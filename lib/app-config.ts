import service from "../service.mjs";

/** A secret arrives as a redacting box; read its text with `.expose()`. */
export type SecretBox = { expose(): string };

export interface AppInput {
  nextAuthSecret: SecretBox;
  nextAuthUrl?: string;
  recaptchaSecretKey?: SecretBox;
  smtpHost?: string;
  smtpPort?: string;
  smtpUser?: string;
  smtpPass?: SecretBox;
  smtpFrom?: string;
  smtpSender?: string;
  storageRegion?: string;
  storageEndpoint?: string;
  storageAccessKeyId?: SecretBox;
  storageSecretAccessKey?: SecretBox;
  storageBucket?: string;
  storageCdnUrl?: string;
  graphhopperApiKey?: SecretBox;
  osrmBaseUrl?: string;
  valhallaBaseUrl?: string;
}

let cached: AppInput | null = null;

/**
 * The app's declared input, read once from the service declaration
 * (`service.input()` caches its result, so this is safe per request).
 */
export function appInput(): AppInput {
  if (!cached) {
    cached = service.input() as AppInput;
  }
  return cached;
}
