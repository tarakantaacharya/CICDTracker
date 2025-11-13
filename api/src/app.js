import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import webhookRoutes from './routes/webhook.js';
import projectRoutes from './routes/projects.js';
import runRoutes from './routes/runs.js';
import authRoutes from './routes/auth.js';
import client from 'prom-client';

const app = express();
app.use(cors());
app.use(bodyParser.json({ verify: (req,res,buf)=>{ req.rawBody = buf; } }));

app.get('/healthz', (req,res)=>res.send('ok'));
client.collectDefaultMetrics();
app.get('/metrics', async (req,res)=>{
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.use('/webhook', webhookRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/runs', runRoutes);
app.use('/api/auth', authRoutes);

export default app;
