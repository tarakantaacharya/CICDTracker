import express from 'express';
import { getProjects } from '../models/Project.js';
import { getRuns } from '../models/Run.js';
const router = express.Router();
router.get('/', async (req,res)=> res.json(await getProjects()));
router.get('/:id/runs', async (req,res)=> {
  const page = parseInt(req.query.page||'1',10); const limit = parseInt(req.query.limit||'20',10);
  res.json(await getRuns(req.params.id, page, limit));
});
export default router;
