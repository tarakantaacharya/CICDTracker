CREATE TABLE IF NOT EXISTS projects (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(255) UNIQUE,
  repo_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS runs (
  id CHAR(36) PRIMARY KEY,
  project_id CHAR(36),
  external_id VARCHAR(255),
  provider VARCHAR(50),
  branch VARCHAR(255),
  commit_sha VARCHAR(255),
  status VARCHAR(50),
  started_at DATETIME,
  finished_at DATETIME,
  repo TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS steps (
  id CHAR(36) PRIMARY KEY,
  run_id CHAR(36),
  name VARCHAR(255),
  status VARCHAR(50),
  started_at DATETIME,
  finished_at DATETIME,
  log_key TEXT,
  FOREIGN KEY (run_id) REFERENCES runs(id) ON DELETE CASCADE
);
