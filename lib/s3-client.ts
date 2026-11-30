import { S3Client } from '@aws-sdk/client-s3';
import { appInput } from './app-config';

// Create a function to get the S3 client
function getS3Client() {
  const input = appInput();

  // Check for required environment variables
  const config = {
    region: input.storageRegion || 'ams3',
    accessKeyId: input.storageAccessKeyId?.expose(),
    secretAccessKey: input.storageSecretAccessKey?.expose(),
    endpoint: input.storageEndpoint,
  };

  // Log configuration (without sensitive data)
  console.log('Initializing S3 client with:', {
    region: config.region,
    endpoint: config.endpoint,
    hasAccessKey: !!config.accessKeyId,
    hasSecretKey: !!config.secretAccessKey,
  });

  return new S3Client({
    region: config.region,
    endpoint: config.endpoint,
    credentials: {
      accessKeyId: config.accessKeyId!,
      secretAccessKey: config.secretAccessKey!,
    },
    forcePathStyle: true,
  });
}

// Export a lazy-loaded client
let s3ClientInstance: S3Client | null = null;

export function getS3ClientInstance(): S3Client {
  if (!s3ClientInstance) {
    try {
      s3ClientInstance = getS3Client();
    } catch (error) {
      console.error('Failed to initialize S3 client:', error);
      throw error;
    }
  }
  return s3ClientInstance;
}
