import db from '../db.js';
import { v4 as uuid } from 'uuid';
export async function upsertProject(name, repo_url) {
  const id = uuid();
  await db.query(`INSERT INTO projects (id, name, repo_url) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE repo_url = VALUES(repo_url)`, [id, name, repo_url]);
  const [rows] = await db.query(`SELECT * FROM projects WHERE name = ?`, [name]);
  return rows[0];
}
export async function getProjects(){
  const [rows] = await db.query(`SELECT * FROM projects ORDER BY created_at DESC`);
  return rows;
}
