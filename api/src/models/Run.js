import db from '../db.js';
import { v4 as uuid } from 'uuid';
export async function createRun(data){
  const id = uuid();
  await db.query(`INSERT INTO runs (id, project_id, external_id, provider, branch, commit_sha, status, started_at, finished_at, repo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, data.project_id, data.external_id, data.provider, data.branch, data.commit_sha, data.status, data.started_at || null, data.finished_at || null, data.repo || null]);
  const [rows] = await db.query(`SELECT * FROM runs WHERE id = ?`, [id]);
  return rows[0];
}
export async function getRuns(projectId, page=1, limit=20){
  const offset = (page-1)*limit;
  const [rows] = await db.query(`SELECT * FROM runs WHERE project_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?`, [projectId, limit, offset]);
  return rows;
}
