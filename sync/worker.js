const IDS = ['hearts', 'bracelets', 'notes'];
const ZERO = { hearts: 0, bracelets: 0, notes: 0 };
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'content-type,x-pass',
};

export class Counter {
  constructor(state) {
    this.state = state;
  }

  async counts() {
    return (await this.state.storage.get('counts')) ?? { ...ZERO };
  }

  async fetch(req) {
    const path = new URL(req.url).pathname;
    if (req.method === 'POST' && path === '/add') {
      const { id, n } = await req.json().catch(() => ({}));
      if (!IDS.includes(id) || !Number.isInteger(n) || n === 0 || Math.abs(n) > 10000) {
        return Response.json({ error: 'bad request' }, { status: 400 });
      }
      const c = await this.counts();
      c[id] = Math.max(0, c[id] + n);
      await this.state.storage.put('counts', c);
      return Response.json(c);
    }
    if (req.method === 'POST' && path === '/reset') {
      const c = { ...ZERO };
      await this.state.storage.put('counts', c);
      return Response.json(c);
    }
    if (req.method === 'GET' && path === '/counts') {
      return Response.json(await this.counts());
    }
    return Response.json({ error: 'not found' }, { status: 404 });
  }
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    // team password: set via `wrangler secret put PASSWORD`, never in the repo
    if (!env.PASSWORD || req.headers.get('x-pass') !== env.PASSWORD) {
      return Response.json({ error: 'unauthorized' }, { status: 401, headers: CORS });
    }
    const stub = env.COUNTER.get(env.COUNTER.idFromName('global'));
    const res = await stub.fetch(req);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(CORS)) out.headers.set(k, v);
    return out;
  },
};
