import AWS from 'aws-sdk';
import config from '../config.js';
let s3=null;
if (config.AWS_S3_BUCKET) {
  const opts = { region: config.AWS_REGION };
  if (config.AWS_S3_FORCE_PATH_STYLE === 'true') { opts.s3ForcePathStyle=true; opts.endpoint=process.env.AWS_S3_ENDPOINT||'http://minio:9000'; }
  AWS.config.update({ accessKeyId: config.AWS_ACCESS_KEY_ID, secretAccessKey: config.AWS_SECRET_ACCESS_KEY, region: config.AWS_REGION });
  s3 = new AWS.S3(opts);
}
export async function uploadLog(key, body){ if (!s3) return null; await s3.putObject({ Bucket: config.AWS_S3_BUCKET, Key: key, Body: body }).promise(); return key; }
export function getPresignedUrl(key, expires=3600){ if (!s3) return null; return s3.getSignedUrl('getObject',{ Bucket: config.AWS_S3_BUCKET, Key: key, Expires: expires }); }
