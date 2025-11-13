#!/usr/bin/env node
import fetch from 'node-fetch';
const [,, runId, token] = process.argv;
if (!runId || !token) { console.error('usage'); process.exit(1); }
const api = process.env.API_URL || 'http://localhost:4000';
(async ()=>{ const r = await fetch(`${api}/api/runs/${runId}/rerun`, { method:'POST', headers:{ Authorization: 'Bearer ' + token }}); console.log(await r.json()); })();
