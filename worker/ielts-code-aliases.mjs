import { newCode, normalizeCode } from './ielts-short-code.mjs';

const nextCleanup = () => Date.now() + 86400000;

// This object is reached only via the Worker binding, never directly by clients.
export class IeltsCodeAliases {
  constructor(ctx) {
    this.storage = ctx.storage;
    this.sql = this.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS codes (code TEXT PRIMARY KEY, token TEXT NOT NULL UNIQUE, expires INTEGER NOT NULL)');
    this.sql.exec('CREATE INDEX IF NOT EXISTS codes_expiry ON codes (expires)');
  }

  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (request.method !== 'POST') return new Response(null, { status: 405 });
    const data = await request.json();
    const now = Math.floor(Date.now() / 1000);
    if (pathname === '/resolve') {
      const code = normalizeCode(data.code);
      if (!code) return new Response(null, { status: 400 });
      const [row] = this.sql.exec('SELECT token FROM codes WHERE code = ? AND expires > ?', code, now).toArray();
      return row ? Response.json(row) : new Response(null, { status: 404 });
    }
    if (pathname !== '/issue') return new Response(null, { status: 404 });
    if (typeof data.token !== 'string' || !data.token || data.token.length > 2300 ||
        !Number.isSafeInteger(data.expires) || data.expires <= now) return new Response(null, { status: 400 });
    // Schedule cleanup before persisting so a failed response cannot orphan a row.
    if (await this.storage.getAlarm() === null) await this.storage.setAlarm(nextCleanup());
    const [existing] = this.sql.exec('SELECT code FROM codes WHERE token = ? AND expires > ?', data.token, now).toArray();
    if (existing) return Response.json(existing);
    for (let i = 0; i < 8; i++) {
      const code = newCode();
      const [created] = this.sql.exec(
        'INSERT OR IGNORE INTO codes (code, token, expires) VALUES (?, ?, ?) RETURNING code',
        code, data.token, data.expires).toArray();
      if (created) return Response.json(created);
    }
    return new Response(null, { status: 503 });
  }

  async alarm() {
    const now = Math.floor(Date.now() / 1000);
    this.sql.exec('DELETE FROM codes WHERE expires <= ?', now);
    const [active] = this.sql.exec('SELECT 1 FROM codes LIMIT 1').toArray();
    if (active) await this.storage.setAlarm(nextCleanup());
  }
}
