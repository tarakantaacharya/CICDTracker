import fetch from 'node-fetch';
import config from '../config.js';
const API = 'https://api.github.com';
export async function rerunWorkflow(owner, repo, runId){
  if (!config.GITHUB_TOKEN) throw new Error('GITHUB_TOKEN not set');
  const url = `${API}/repos/${owner}/${repo}/actions/runs/${runId}/rerun`;
  const res = await fetch(url, { method: 'POST', headers: { Authorization: `token ${config.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json' }});
  if (!res.ok) throw new Error('rerun failed ' + res.status);
  return res.status;
}
