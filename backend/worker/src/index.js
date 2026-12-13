const SESSION_COOKIE = "larya_session";
const SESSION_SECONDS = 60 * 60 * 24 * 14;
const PASSWORD_ITERATIONS = 210000;
const MAX_BODY_BYTES = 1024 * 1024;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
  });
}
function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = env.ALLOWED_ORIGIN || new URL(request.url).origin;
  if (!origin || origin !== allowed) return {};
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-credentials": "true",
    "access-control-allow-methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "access-control-allow-headers": "Content-Type",
    "vary": "Origin"
  };
}
function cookieOptions(env, maxAge) {
  const domain = env.COOKIE_DOMAIN ? `; Domain=${env.COOKIE_DOMAIN}` : "";
  return `Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}${domain}`;
}
function getCookie(request, name) {
  const raw = request.headers.get("Cookie") || "";
  for (const part of raw.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return "";
}
function toBase64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function randomToken(bytes = 32) {
  const data = new Uint8Array(bytes);
  crypto.getRandomValues(data);
  return toBase64Url(data);
}
async function sha256(value) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return toBase64Url(new Uint8Array(bytes));
}
async function passwordHash(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: PASSWORD_ITERATIONS, hash: "SHA-256" }, key, 256);
  return toBase64Url(new Uint8Array(bits));
}
function fromBase64Url(value) {
  const base = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base + "=".repeat((4 - base.length % 4) % 4));
  return Uint8Array.from(binary, c => c.charCodeAt(0));
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function readJson(request) {
  const length = Number(request.headers.get("Content-Length") || 0);
  if (length > MAX_BODY_BYTES) throw Object.assign(new Error("Ukuran permintaan terlalu besar."), { status: 413 });
  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) throw Object.assign(new Error("Ukuran permintaan terlalu besar."), { status: 413 });
  try { return JSON.parse(raw || "{}"); } catch { throw Object.assign(new Error("Format JSON tidak valid."), { status: 400 }); }
}
function isConfiguredOwner(user, env) {
  const configured = String(env.OWNER_USERNAME || '').trim().toLowerCase();
  return !!configured && !!user && user.role === 'owner' && String(user.username || '').toLowerCase() === configured;
}
function publicUser(row, env) {
  return { id: row.id, username: row.username, displayName: row.display_name, role: isConfiguredOwner(row, env) ? 'owner' : row.role, createdAt: row.created_at };
}
async function currentUser(request, env) {
  const token = getCookie(request, SESSION_COOKIE);
  if (!token) return null;
  const hash = await sha256(token);
  const row = await env.DB.prepare(
    "SELECT u.id,u.username,u.display_name,u.role,u.created_at FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=?1 AND s.expires_at>?2"
  ).bind(hash, Math.floor(Date.now() / 1000)).first();
  return row || null;
}
async function createSession(user, env) {
  const token = randomToken();
  const tokenHash = await sha256(token);
  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare("DELETE FROM sessions WHERE expires_at<=?1").bind(now).run();
  await env.DB.prepare("INSERT INTO sessions(token_hash,user_id,expires_at,created_at) VALUES(?1,?2,?3,?4)")
    .bind(tokenHash, user.id, now + SESSION_SECONDS, now).run();
  return token;
}
function validateWork(input) {
  if (!input || typeof input !== "object") throw Object.assign(new Error("Data karya tidak valid."), { status: 400 });
  const text = (v, max) => typeof v === "string" ? v.trim().slice(0, max) : "";
  const title = text(input.title, 100);
  const category = text(input.category, 50);
  if (!title || !category) throw Object.assign(new Error("Judul dan kategori wajib diisi."), { status: 400 });
  const chapters = Array.isArray(input.chapters) ? input.chapters.slice(0, 300).map((c, i) => ({
    kind: text(c?.kind, 40) || "Bab",
    title: text(c?.title, 120) || `Bagian ${i + 1}`,
    body: text(c?.body, 150000)
  })) : [];
  if (!chapters.length || !chapters.some(c => c.body)) throw Object.assign(new Error("Karya harus memiliki isi bagian."), { status: 400 });
  const visibility = ["public", "unlisted", "private"].includes(input.visibility) ? input.visibility : "public";
  return {
    title, category, author: text(input.author, 60), workType: text(input.workType, 40) || "Mandiri",
    seriesName: text(input.seriesName, 100), relatedWork: text(input.relatedWork, 100),
    genre: text(input.genre, 120), synopsis: text(input.synopsis, 3000),
    visibility, chapters
  };
}
function rowToWork(row) {
  let chapters = [];
  try { chapters = JSON.parse(row.chapters_json || "[]"); } catch {}
  return {
    id: row.id, ownerId: row.owner_id, title: row.title, category: row.category, author: row.author,
    workType: row.work_type, seriesName: row.series_name, relatedWork: row.related_work,
    genre: row.genre, synopsis: row.synopsis, visibility: row.visibility,
    chapters, createdAt: row.created_at, updatedAt: row.updated_at
  };
}
async function requireUser(request, env) {
  const user = await currentUser(request, env);
  if (!user) throw Object.assign(new Error("Silakan masuk terlebih dahulu."), { status: 401 });
  return user;
}
async function handle(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const method = request.method;

  // Liveness must remain testable even before D1 is attached.
  if (method === "GET" && path === "/api/health") {
    return json({ ok: true, service: "Larya API", version: "0.2.0", databaseConfigured: !!env.DB });
  }
  if (!env.DB) return json({ error: "Database belum dikonfigurasi." }, 503);

  if (method === "POST" && path === "/api/register") {
    const data = await readJson(request);
    const username = String(data.username || "").trim().toLowerCase();
    const display = String(data.displayName || username).trim().slice(0, 60);
    const password = String(data.password || "");
    const configuredOwner = String(env.OWNER_USERNAME || '').trim().toLowerCase();
    const claimingOwner = !!configuredOwner && username === configuredOwner;
    if (claimingOwner && (!env.OWNER_SETUP_KEY || String(data.ownerSetupKey || '') !== String(env.OWNER_SETUP_KEY))) return json({ error: 'Kunci pendaftaran pemilik tidak valid.' }, 403);
    const role = claimingOwner ? 'owner' : (['reader', 'writer'].includes(data.role) ? data.role : 'reader');
    if (!/^[a-z0-9_]{3,24}$/.test(username)) return json({ error: "Nama pengguna harus 3–24 karakter: huruf kecil, angka, atau garis bawah." }, 400);
    if (password.length < 10 || password.length > 128) return json({ error: "Kata sandi harus 10–128 karakter." }, 400);
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const hash = await passwordHash(password, salt);
    const user = { id: crypto.randomUUID(), username, display_name: display || username, role, created_at: new Date().toISOString() };
    try {
      await env.DB.prepare("INSERT INTO users(id,username,display_name,password_salt,password_hash,role) VALUES(?1,?2,?3,?4,?5,?6)")
        .bind(user.id, username, user.display_name, toBase64Url(salt), hash, role).run();
    } catch {
      return json({ error: "Nama pengguna sudah digunakan." }, 409);
    }
    const token = await createSession(user, env);
    return json({ user: publicUser(user, env) }, 201, { "set-cookie": `${SESSION_COOKIE}=${encodeURIComponent(token)}; ${cookieOptions(env, SESSION_SECONDS)}` });
  }

  if (method === "POST" && path === "/api/login") {
    const data = await readJson(request);
    const username = String(data.username || "").trim().toLowerCase();
    const password = String(data.password || "");
    const user = await env.DB.prepare("SELECT * FROM users WHERE username=?1").bind(username).first();
    if (!user || password.length > 128) return json({ error: "Nama pengguna atau kata sandi tidak cocok." }, 401);
    const calculated = await passwordHash(password, fromBase64Url(user.password_salt));
    if (!safeEqual(calculated, user.password_hash)) return json({ error: "Nama pengguna atau kata sandi tidak cocok." }, 401);
    const token = await createSession(user, env);
    return json({ user: publicUser(user, env) }, 200, { "set-cookie": `${SESSION_COOKIE}=${encodeURIComponent(token)}; ${cookieOptions(env, SESSION_SECONDS)}` });
  }

  if (method === "POST" && path === "/api/logout") {
    const token = getCookie(request, SESSION_COOKIE);
    if (token) await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?1").bind(await sha256(token)).run();
    return json({ ok: true }, 200, { "set-cookie": `${SESSION_COOKIE}=; ${cookieOptions(env, 0)}` });
  }

  if (method === "GET" && path === "/api/me") {
    const user = await currentUser(request, env);
    return user ? json({ user: publicUser(user, env) }) : json({ user: null }, 401);
  }


  // Wallet and creator-contract foundation (server-authoritative ledger).
  if (method === "GET" && path === "/api/wallet") {
    const user = await requireUser(request, env);
    const balance = await env.DB.prepare("SELECT COALESCE(SUM(amount),0) AS balance FROM coin_ledger WHERE user_id=?1").bind(user.id).first();
    const entries = await env.DB.prepare("SELECT id,amount,reason,created_at FROM coin_ledger WHERE user_id=?1 ORDER BY created_at DESC LIMIT 50").bind(user.id).all();
    return json({ balance: Number(balance?.balance || 0), entries: entries.results || [] });
  }

  if (method === "GET" && path === "/api/contracts") {
    const user = await requireUser(request, env);
    const owner = isConfiguredOwner(user, env);
    const result = owner
      ? await env.DB.prepare("SELECT c.*,u.username,w.title AS work_title FROM creator_contracts c JOIN users u ON u.id=c.creator_id JOIN works w ON w.id=c.work_id ORDER BY c.created_at DESC LIMIT 200").all()
      : await env.DB.prepare("SELECT c.*,w.title AS work_title FROM creator_contracts c JOIN works w ON w.id=c.work_id WHERE c.creator_id=?1 ORDER BY c.created_at DESC LIMIT 100").bind(user.id).all();
    return json({ contracts: result.results || [] });
  }

  if (method === "POST" && path === "/api/contracts") {
    const user = await requireUser(request, env);
    if (user.role === "reader") return json({ error: "Akun Pembaca tidak dapat mengajukan kontrak." }, 403);
    const data = await readJson(request);
    const workId = String(data.workId || "");
    const terms = typeof data.terms === "string" ? data.terms.trim().slice(0, 5000) : "";
    const requestedCoins = Number(data.requestedCoins || 0);
    if (!/^[a-zA-Z0-9_-]{1,80}$/.test(workId) || !terms || !Number.isSafeInteger(requestedCoins) || requestedCoins < 0 || requestedCoins > 1000000000) {
      return json({ error: "Karya, ketentuan, atau jumlah koin tidak valid." }, 400);
    }
    const work = await env.DB.prepare("SELECT id FROM works WHERE id=?1 AND owner_id=?2").bind(workId, user.id).first();
    if (!work) return json({ error: "Kontrak hanya dapat diajukan untuk karya milik sendiri yang tersimpan di server." }, 404);
    const pending = await env.DB.prepare("SELECT id FROM creator_contracts WHERE work_id=?1 AND status IN ('pending','accepted') LIMIT 1").bind(workId).first();
    if (pending) return json({ error: "Karya ini sudah memiliki kontrak yang masih berjalan." }, 409);
    const id = crypto.randomUUID();
    try {
      await env.DB.prepare("INSERT INTO creator_contracts(id,creator_id,work_id,requested_coins,terms,status) VALUES(?1,?2,?3,?4,?5,'pending')")
        .bind(id, user.id, workId, requestedCoins, terms).run();
    } catch (error) {
      // A partial unique index also protects against two simultaneous submissions.
      if (/unique constraint failed|constraint failed/i.test(String(error?.message || error))) {
        return json({ error: "Karya ini sudah memiliki kontrak yang masih berjalan." }, 409);
      }
      throw error;
    }
    return json({ ok: true, id, status: "pending" }, 201);
  }

  if (path.startsWith("/api/admin/contracts/") && method === "PATCH") {
    const user = await requireUser(request, env);
    if (!isConfiguredOwner(user, env)) return json({ error: "Akses khusus pemilik Larya." }, 403);
    const id = path.slice("/api/admin/contracts/".length);
    if (!/^[a-zA-Z0-9_-]{1,80}$/.test(id)) return json({ error: "ID kontrak tidak valid." }, 400);
    const data = await readJson(request);
    const status = String(data.status || "");
    const contract = await env.DB.prepare("SELECT * FROM creator_contracts WHERE id=?1").bind(id).first();
    if (!contract) return json({ error: "Kontrak tidak ditemukan." }, 404);
    if (!["accepted","rejected","completed"].includes(status)) return json({ error: "Status kontrak tidak valid." }, 400);
    if (contract.status === "completed" || contract.status === "rejected") return json({ error: "Kontrak yang sudah ditutup tidak dapat diubah." }, 409);
    if (status === "completed" && contract.status !== "accepted") return json({ error: "Kontrak harus diterima sebelum diselesaikan." }, 409);
    const reward = data.rewardCoins === undefined ? Number(contract.reward_coins || 0) : Number(data.rewardCoins);
    if (!Number.isSafeInteger(reward) || reward < 0 || reward > 1000000000) return json({ error: "Nilai hadiah koin tidak valid." }, 400);
    const updateContract = env.DB.prepare("UPDATE creator_contracts SET status=?1,reward_coins=?2,reviewed_at=datetime('now'),updated_at=datetime('now') WHERE id=?3")
      .bind(status, reward, id);
    if (status === "completed" && reward > 0) {
      // D1 batch is transactional: contract completion and its reward ledger entry
      // either commit together or neither is committed.
      const creditReward = env.DB.prepare("INSERT OR IGNORE INTO coin_ledger(id,user_id,amount,reason,reference_type,reference_id) VALUES(?1,?2,?3,?4,'contract',?5)")
        .bind(crypto.randomUUID(), contract.creator_id, reward, "Hadiah kontrak karya selesai", id);
      await env.DB.batch([updateContract, creditReward]);
    } else {
      await updateContract.run();
    }
    return json({ ok: true, id, status, rewardCoins: reward });
  }

  if (method === "POST" && path === "/api/admin/coins") {
    const user = await requireUser(request, env);
    if (!isConfiguredOwner(user, env)) return json({ error: "Akses khusus pemilik Larya." }, 403);
    const data = await readJson(request);
    const targetId = String(data.userId || "");
    const amount = Number(data.amount);
    const reason = typeof data.reason === "string" ? data.reason.trim().slice(0, 300) : "";
    if (!targetId || !Number.isSafeInteger(amount) || amount === 0 || Math.abs(amount) > 1000000000 || !reason) return json({ error: "Pengguna, jumlah, dan alasan transaksi wajib valid." }, 400);
    const target = await env.DB.prepare("SELECT id FROM users WHERE id=?1").bind(targetId).first();
    if (!target) return json({ error: "Pengguna tidak ditemukan." }, 404);
    await env.DB.prepare("INSERT INTO coin_ledger(id,user_id,amount,reason,reference_type,reference_id) VALUES(?1,?2,?3,?4,'admin',?5)")
      .bind(crypto.randomUUID(), targetId, amount, reason, crypto.randomUUID()).run();
    return json({ ok: true });
  }

  if (method === "GET" && path === "/api/admin/works") {
    const user = await requireUser(request, env);
    if (!isConfiguredOwner(user, env)) return json({ error: 'Akses khusus pemilik Larya.' }, 403);
    const result = await env.DB.prepare("SELECT * FROM works ORDER BY updated_at DESC LIMIT 500").all();
    return json({ works: (result.results || []).map(rowToWork) });
  }

  if (method === "GET" && path === "/api/works") {
    const result = await env.DB.prepare("SELECT * FROM works WHERE visibility='public' ORDER BY updated_at DESC LIMIT 100").all();
    return json({ works: (result.results || []).map(rowToWork) });
  }

  if (path.startsWith("/api/works/")) {
    const id = path.slice("/api/works/".length);
    if (!/^[a-zA-Z0-9_-]{1,80}$/.test(id)) return json({ error: "ID karya tidak valid." }, 400);
    if (method === "GET") {
      const viewer = await currentUser(request, env);
      const row = viewer
        ? await env.DB.prepare("SELECT * FROM works WHERE id=?1 AND (visibility IN ('public','unlisted') OR owner_id=?2)").bind(id, viewer.id).first()
        : await env.DB.prepare("SELECT * FROM works WHERE id=?1 AND visibility IN ('public','unlisted')").bind(id).first();
      return row ? json({ work: rowToWork(row) }) : json({ error: "Karya tidak ditemukan." }, 404);
    }
    const user = await requireUser(request, env);
    const row = await env.DB.prepare("SELECT * FROM works WHERE id=?1").bind(id).first();
    if (!row) return json({ error: "Karya tidak ditemukan." }, 404);
    if (method === "DELETE") {
      if (row.owner_id !== user.id && !isConfiguredOwner(user, env)) return json({ error: "Kamu tidak memiliki izin untuk menghapus karya ini." }, 403);
      await env.DB.prepare("UPDATE works SET related_work='',work_type=CASE WHEN series_name<>'' THEN 'Seri' ELSE 'Mandiri' END,updated_at=datetime('now') WHERE related_work=?1 AND work_type IN ('Sekuel','Prekuel','Spin-off','Cerita sampingan')").bind(row.title).run();
      await env.DB.prepare("DELETE FROM works WHERE id=?1").bind(id).run();
      return json({ ok: true });
    }
    if (row.owner_id !== user.id) return json({ error: "Kamu tidak memiliki izin untuk mengubah karya ini." }, 403);
    if (method === "PUT") {
      const work = validateWork(await readJson(request));
      await env.DB.prepare("UPDATE works SET title=?1,category=?2,author=?3,work_type=?4,series_name=?5,related_work=?6,genre=?7,synopsis=?8,visibility=?9,chapters_json=?10,updated_at=datetime('now') WHERE id=?11")
        .bind(work.title, work.category, work.author, work.workType, work.seriesName, work.relatedWork, work.genre, work.synopsis, work.visibility, JSON.stringify(work.chapters), id).run();
      return json({ ok: true, id });
    }
    return json({ error: "Metode tidak didukung." }, 405);
  }

  if (method === "POST" && path === "/api/works") {
    const user = await requireUser(request, env);
    if (user.role === "reader") return json({ error: "Peran Pembaca saja tidak dapat menerbitkan karya." }, 403);
    const work = validateWork(await readJson(request));
    const id = crypto.randomUUID();
    await env.DB.prepare("INSERT INTO works(id,owner_id,title,category,author,work_type,series_name,related_work,genre,synopsis,visibility,chapters_json) VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12)")
      .bind(id, user.id, work.title, work.category, work.author || user.display_name, work.workType, work.seriesName, work.relatedWork, work.genre, work.synopsis, work.visibility, JSON.stringify(work.chapters)).run();
    return json({ ok: true, id }, 201);
  }

  return json({ error: "Endpoint tidak ditemukan." }, 404);
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.headers.get("Origin") && !cors["access-control-allow-origin"]) return json({ error: "Origin tidak diizinkan." }, 403);
    try {
      const response = await handle(request, env);
      const headers = new Headers(response.headers);
      for (const [key, value] of Object.entries(cors)) headers.set(key, value);
      return new Response(response.body, { status: response.status, headers });
    } catch (error) {
      return json({ error: error?.status ? error.message : "Terjadi kesalahan server." }, error?.status || 500, cors);
    }
  }
};
