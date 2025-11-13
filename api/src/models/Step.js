import db from '../db.js';
import { v4 as uuid } from 'uuid';
export async function createStep(runId, step){
  const id = uuid();
  await db.query(`INSERT INTO steps (id, run_id, name, status, started_at, finished_at, log_key) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [id, runId, step.name, step.status, step.started_at || null, step.finished_at || null, step.log_key || null]);
}
