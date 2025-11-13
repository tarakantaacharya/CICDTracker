import jwt from 'jsonwebtoken';
import config from '../config.js';
export function signToken(payload){ return jwt.sign(payload, config.JWT_SECRET, { expiresIn: '7d' }); }
export function verifyJWT(req,res,next){
  const a = req.get('Authorization')||'';
  if (!a.startsWith('Bearer ')) return res.status(401).json({ error:'Missing token' });
  const token = a.slice(7);
  try { req.user = jwt.verify(token, config.JWT_SECRET); return next(); }
  catch(e){ return res.status(401).json({ error:'Invalid token' }); }
}
