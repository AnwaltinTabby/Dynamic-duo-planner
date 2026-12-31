const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');

const PORT = Number(process.env.PORT) || 2027;
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = path.join(ROOT, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const SESSION_DAYS = 30;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(STORE_PATH)) {
    writeStore({
      setupComplete: false,
      coupleName: '',
      users: [],
      sessions: {},
      private: {},
      shared: defaultShared(),
    });
  }
}

function defaultShared() {
  return {
    coupleLeaving: {},
    coupleCalendar: {},
    coupleActiveArea: 'Health & Wellness',
    coupleStrategies: {},
    coupleNotes: {},
    datesDone: {},
    events: [],
    weekly: {},
    monthly: {},
    monthSlots: {},
    dateNights: {},
    sharedLetter: { body: '', sealed: true },
    updatedAt: null,
    updatedBy: null,
  };
}

function readStore() {
  ensureStore();
  return JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
}

function writeStore(store) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = STORE_PATH + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(store, null, 2));
  fs.renameSync(tmp, STORE_PATH);
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = String(stored || '').split(':');
  if (!salt || !hash) return false;
  const check = crypto.scryptSync(String(password), salt, 64).toString('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(check, 'hex'));
  } catch {
    return false;
  }
}

function parseCookies(header) {
  const out = {};
  String(header || '')
    .split(';')
    .forEach((part) => {
      const idx = part.indexOf('=');
      if (idx === -1) return;
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    });
  return out;
}

function send(res, status, body, headers = {}) {
  const payload = typeof body === 'string' ? body : JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': typeof body === 'string' ? 'text/plain; charset=utf-8' : 'application/json; charset=utf-8',
    ...headers,
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 2_000_000) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function publicUser(user) {
  return { id: user.id, name: user.name };
}

function getSessionUser(req, store) {
  const token = parseCookies(req.headers.cookie).planner_session;
  if (!token || !store.sessions[token]) return null;
  const session = store.sessions[token];
  if (Date.now() > session.expiresAt) {
    delete store.sessions[token];
    writeStore(store);
    return null;
  }
  return store.users.find((user) => user.id === session.userId) || null;
}

function setSessionCookie(token) {
  const maxAge = SESSION_DAYS * 24 * 60 * 60;
  return `planner_session=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${maxAge}`;
}

function clearSessionCookie() {
  return 'planner_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0';
}

function lanAddresses() {
  const nets = os.networkInterfaces();
  const found = [];
  Object.values(nets).forEach((list) => {
    (list || []).forEach((item) => {
      if (item.family === 'IPv4' && !item.internal) found.push(item.address);
    });
  });
  return found;
}

function serveStatic(req, res) {
  let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';
  const filePath = path.normalize(path.join(PUBLIC_DIR, urlPath));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    send(res, 403, 'Forbidden');
    return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      fs.readFile(path.join(PUBLIC_DIR, 'index.html'), (fallbackErr, html) => {
        if (fallbackErr) {
          send(res, 404, 'Not found');
          return;
        }
        res.writeHead(200, { 'Content-Type': MIME['.html'] });
        res.end(html);
      });
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
    res.end(data);
  });
}

async function handleApi(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const store = readStore();

  if (req.method === 'GET' && url.pathname === '/api/status') {
    const user = getSessionUser(req, store);
    send(res, 200, {
      setupComplete: !!store.setupComplete,
      coupleName: store.coupleName || '',
      people: (store.users || []).map((person) => person.name),
      loggedIn: !!user,
      user: user ? publicUser(user) : null,
      partner: user ? publicUser(store.users.find((item) => item.id !== user.id) || { id: '', name: '' }) : null,
    });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/setup') {
    if (store.setupComplete) {
      send(res, 400, { error: 'This planner is already set up.' });
      return;
    }
    const body = await readBody(req);
    const coupleName = String(body.coupleName || '').trim() || 'Our 2027';
    const people = [body.user1, body.user2];
    const sharedPassword = String(body.password || body.user1?.password || '');
    if (people.some((person) => !person || !String(person.name || '').trim()) || sharedPassword.length < 4) {
      send(res, 400, { error: 'Add the duo name, both names, and a common password of at least 4 characters.' });
      return;
    }
    const names = people.map((person) => String(person.name).trim());
    if (names[0].toLowerCase() === names[1].toLowerCase()) {
      send(res, 400, { error: 'Please use two different names.' });
      return;
    }
    store.coupleName = coupleName;
    store.users = people.map((person, index) => ({
      id: `user${index + 1}`,
      name: String(person.name).trim(),
      passwordHash: hashPassword(sharedPassword),
    }));
    store.private = { user1: {}, user2: {} };
    store.shared = defaultShared();
    store.setupComplete = true;
    const token = crypto.randomBytes(24).toString('hex');
    store.sessions[token] = {
      userId: 'user1',
      expiresAt: Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000,
    };
    writeStore(store);
    send(res, 200, { ok: true, user: publicUser(store.users[0]) }, { 'Set-Cookie': setSessionCookie(token) });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/login') {
    const body = await readBody(req);
    const name = String(body.name || '').trim().toLowerCase();
    const user = store.users.find((item) => item.name.toLowerCase() === name);
    if (!user || !verifyPassword(body.password || '', user.passwordHash)) {
      send(res, 401, { error: 'Name or password is incorrect.' });
      return;
    }
    const token = crypto.randomBytes(24).toString('hex');
    store.sessions[token] = {
      userId: user.id,
      expiresAt: Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000,
    };
    writeStore(store);
    send(res, 200, { ok: true, user: publicUser(user) }, { 'Set-Cookie': setSessionCookie(token) });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/logout') {
    const token = parseCookies(req.headers.cookie).planner_session;
    if (token && store.sessions[token]) {
      delete store.sessions[token];
      writeStore(store);
    }
    send(res, 200, { ok: true }, { 'Set-Cookie': clearSessionCookie() });
    return;
  }

  const user = getSessionUser(req, store);
  if (!user) {
    send(res, 401, { error: 'Please log in.' });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/state') {
    const partner = store.users.find((item) => item.id !== user.id);
    send(res, 200, {
      coupleName: store.coupleName,
      user: publicUser(user),
      partner: partner ? publicUser(partner) : null,
      private: store.private[user.id] || {},
      shared: store.shared || defaultShared(),
    });
    return;
  }

  if (req.method === 'PUT' && url.pathname === '/api/private') {
    const body = await readBody(req);
    store.private[user.id] = body && typeof body === 'object' ? body : {};
    writeStore(store);
    send(res, 200, { ok: true, savedAt: new Date().toISOString() });
    return;
  }

  if (req.method === 'PUT' && url.pathname === '/api/shared') {
    const body = await readBody(req);
    store.shared = {
      ...defaultShared(),
      ...(store.shared || {}),
      ...(body && typeof body === 'object' ? body : {}),
      updatedAt: new Date().toISOString(),
      updatedBy: user.name,
    };
    writeStore(store);
    send(res, 200, { ok: true, savedAt: store.shared.updatedAt, updatedBy: user.name });
    return;
  }

  send(res, 404, { error: 'Not found' });
}

const server = http.createServer(async (req, res) => {
  try {
    if ((req.url || '').startsWith('/api/')) {
      await handleApi(req, res);
      return;
    }
    serveStatic(req, res);
  } catch (error) {
    send(res, 400, { error: error.message || 'Request failed' });
  }
});

ensureStore();
server.listen(PORT, '0.0.0.0', () => {
  const lans = lanAddresses();
  console.log(`2027 Couple Planner is running`);
  console.log(`On this computer: http://localhost:${PORT}`);
  lans.forEach((ip) => console.log(`On your phone (same Wi-Fi): http://${ip}:${PORT}`));
});
