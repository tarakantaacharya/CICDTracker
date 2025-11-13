import express from 'express';
import { signToken } from '../middleware/auth.js';
import fetch from 'node-fetch';
import config from '../config.js';
const router = express.Router();
router.post('/login', (req,res)=> {
  const { username } = req.body;
  if(!username) return res.status(400).json({ error:'username required' });
  const token = signToken({ username });
  res.json({ token });
});
router.get('/github', (req,res)=>{
  const url = `https://github.com/login/oauth/authorize?client_id=${config.OAUTH_GITHUB_CLIENT_ID}&redirect_uri=${encodeURIComponent(config.OAUTH_CALLBACK_URL)}&scope=repo`;
  res.redirect(url);
});
router.get('/github/callback', async (req,res)=>{
  const code = req.query.code; if(!code) return res.status(400).send('missing code');
  const tokenRes = await fetch('https://github.com/login/oauth/access_token', { method:'POST', headers:{ Accept:'application/json','Content-Type':'application/json' }, body: JSON.stringify({ client_id: config.OAUTH_GITHUB_CLIENT_ID, client_secret: config.OAUTH_GITHUB_CLIENT_SECRET, code })});
  const tokenJson = await tokenRes.json();
  const ghToken = tokenJson.access_token;
  const userRes = await fetch('https://api.github.com/user', { headers:{ Authorization: `token ${ghToken}` }});
  const user = await userRes.json();
  const jwt = signToken({ provider:'github', login: user.login });
  res.redirect((process.env.FRONTEND_URL||'http://localhost:5173') + '/?token=' + jwt);
});
export default router;
