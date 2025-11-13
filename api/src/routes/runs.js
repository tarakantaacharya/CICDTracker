import express from 'express';
import db from '../db.js';
import { getPresignedUrl } from '../utils/s3.js';
import { rerunWorkflow } from '../utils/githubClient.js';
import { verifyJWT } from '../middleware/auth.js';
const router = express.Router();
router.get('/:id', async (req,res)=>{
  const [rows] = await db.query('SELECT * FROM runs WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'not found' });
  const run = rows[0];
  const [steps] = await db.query('SELECT * FROM steps WHERE run_id = ? ORDER BY started_at', [run.id]);
  for (const s of steps) if (s.log_key) s.log_url = getPresignedUrl(s.log_key);
  res.json({ ...run, steps });
});
router.post('/:id/rerun', verifyJWT, async (req,res)=>{
  const [rows] = await db.query('SELECT * FROM runs WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'not found' });
  const run = rows[0];
  let owner='', repo='';
  try {
    const url = new URL(run.repo);
    const parts = url.pathname.split('/').filter(Boolean);
    owner = parts[0]; repo = parts[1];
  } catch(e){}
  if (!owner || !repo) return res.status(400).json({ error:'owner/repo unknown' });
  try { await rerunWorkflow(owner, repo, run.external_id); res.json({ ok:true }); }
  catch(err){ res.status(500).json({ error: err.message }); }
});
export default router;
