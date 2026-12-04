import { neon } from '@neondatabase/serverless';

// Created on first use, not at import time: on Cloudflare, environment
// variables are only filled in once a request arrives.
let client;
function get() {
  if (!client) {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');
    client = neon(process.env.DATABASE_URL);
  }
  return client;
}

// Same usage as before: sql`...`, sql.query(text, params), sql.transaction([...]).
export const sql = new Proxy(function () {}, {
  apply: (_t, _this, args) => get()(...args),
  get: (_t, prop) => {
    const c = get();
    const v = c[prop];
    return typeof v === 'function' ? v.bind(c) : v;
  },
});
