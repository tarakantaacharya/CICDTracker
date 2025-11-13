import mysql from 'mysql2/promise';
import config from './config.js';
import { URL } from 'url';
function parseMysqlUri(uri){
  const u = new URL(uri);
  return { host:u.hostname, port:u.port||3306, user:u.username, password:u.password, database:u.pathname.replace(/^\//,'') };
}
const opts = parseMysqlUri(config.DATABASE_URL);
const pool = mysql.createPool({ host:opts.host, port:opts.port, user:opts.user, password:opts.password, database:opts.database, waitForConnections:true, connectionLimit:10});
export default pool;
