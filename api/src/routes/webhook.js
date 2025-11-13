import express from 'express';
import verifyGithubSignature from '../middleware/verifyGithubSig.js';
import { normalize } from '../utils/normalizer.js';
import { upsertProject } from '../models/Project.js';
import { createRun } from '../models/Run.js';
import { createStep } from '../models/Step.js';
import { uploadLog } from '../utils/s3.js';
import redis from '../redis.js';
const router = express.Router();
router.post('/:provider', verifyGithubSignature, async (req, res) => {
  try {
    const canonical = normalize(req.params.provider, req.body);
    const project = await upsertProject(canonical.project.name, canonical.project.repo_url);
    const run = await createRun({ ...canonical, project_id: project.id, repo: canonical.project.repo_url });
    for (const step of canonical.steps || []) {
      let key = null;
      if (step.log) {
        const s3key = `logs/${project.name}/${run.id}/${Date.now()}.log`;
        await uploadLog(s3key, step.log);
        key = s3key;
      }
      await createStep(run.id, { ...step, log_key: key });
    }
    try { await redis.incr('metrics:cicd:events'); } catch(e){}
    res.json({ ok:true, run });
  } catch(err) {
    console.error(err); res.status(500).json({ ok:false, error: err.message });
  }
});
export default router;
