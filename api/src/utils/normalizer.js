export function normalize(provider, payload){
  if (provider === 'github') {
    const run = payload.workflow_run || payload;
    const repo = payload.repository || {};
    return {
      provider: 'github',
      external_id: String(run.id || run.run_id || ''),
      project: { name: repo.name || 'unknown', repo_url: repo.html_url || repo.url || '' },
      branch: run.head_branch || run.ref || '',
      commit_sha: run.head_sha || '',
      status: run.conclusion || run.status || '',
      started_at: run.run_started_at || null,
      finished_at: run.updated_at || null,
      steps: []
    };
  }
  throw new Error('unsupported provider ' + provider);
}
