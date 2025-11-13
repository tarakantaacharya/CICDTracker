import crypto from 'crypto';
import config from '../config.js';
export default function verifyGithubSignature(req, res, next) {
  const secret = config.GITHUB_WEBHOOK_SECRET;
  if (!secret) return next();
  const sig = req.get('X-Hub-Signature-256') || req.get('x-hub-signature-256');
  if (!sig) return res.status(401).json({ error: 'Missing signature' });
  const raw = req.rawBody || Buffer.from(JSON.stringify(req.body));
  const hmac = crypto.createHmac('sha256', secret);
  hmac.update(raw);
  const digest = 'sha256=' + hmac.digest('hex');
  try {
    const valid = crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(sig));
    if (!valid) return res.status(401).json({ error: 'Invalid signature' });
  } catch(e){
    return res.status(401).json({ error: 'Invalid signature' });
  }
  return next();
}
