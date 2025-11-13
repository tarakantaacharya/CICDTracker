import { createClient } from 'redis';
import config from './config.js';
const client = createClient({ url: config.REDIS_URL });
client.connect().catch(e=>console.error('redis err',e));
export default client;
