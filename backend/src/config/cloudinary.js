import { v2 as cloudinary } from 'cloudinary';
import { config } from './env.js';

const credentials = config.cloudinary;
const isCloudinaryConfigured = Boolean(
  credentials.cloudName && credentials.apiKey && credentials.apiSecret,
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: credentials.cloudName,
    api_key: credentials.apiKey,
    api_secret: credentials.apiSecret,
    secure: true,
  });
}

export { cloudinary, isCloudinaryConfigured };
