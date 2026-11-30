import { appRoot } from "@prisma/composer";
import { variable } from "@prisma/composer-prisma-cloud";
import { postgres, dataContract } from "@prisma/composer-prisma-cloud/orm";
import service from "./service.mjs";
import contractJson from "./prisma/client/contract.json" with { type: "json" };

export default appRoot("aidmap", ({ provision }) => {
  const db = provision(
    postgres({
      name: "db",
      contract: dataContract(contractJson),
      config: "./prisma.config.ts",
    }),
  );

  const nextAuthSecret = provision(variable.secret({ name: "NEXTAUTH_SECRET" })); // Signs NextAuth session tokens (JWTs) for login and API auth.
  const nextAuthUrl = provision(variable({ name: "NEXTAUTH_URL" })); // Base URL used to build absolute links such as password-reset emails.
  const recaptchaSecretKey = provision(variable.secret({ name: "RECAPTCHA_SECRET_KEY" })); // Verifies reCAPTCHA tokens on password-reset requests.
  const smtpHost = provision(variable({ name: "SMTP_HOST" })); // Host of the SMTP server that sends transactional email.
  const smtpPort = provision(variable({ name: "SMTP_PORT" })); // Port of the SMTP server that sends transactional email.
  const smtpUser = provision(variable({ name: "SMTP_USER" })); // User for the SMTP server that sends transactional email.
  const smtpPass = provision(variable.secret({ name: "SMTP_PASS" })); // Password for the SMTP server that sends transactional email.
  const smtpFrom = provision(variable({ name: "SMTP_FROM" })); // From address of transactional email.
  const smtpSender = provision(variable({ name: "SMTP_SENDER" })); // Display name of the transactional email sender.
  const storageRegion = provision(variable({ name: "STORAGE_REGION" })); // Region of the S3-compatible storage that holds uploads.
  const storageEndpoint = provision(variable({ name: "STORAGE_ENDPOINT" })); // Endpoint of the S3-compatible storage that holds uploads.
  const storageAccessKeyId = provision(variable.secret({ name: "STORAGE_ACCESS_KEY_ID" })); // Access key for the S3-compatible storage that holds uploads.
  const storageSecretAccessKey = provision(variable.secret({ name: "STORAGE_SECRET_ACCESS_KEY" })); // Secret key for the S3-compatible storage that holds uploads.
  const storageBucket = provision(variable({ name: "STORAGE_BUCKET" })); // Bucket of the S3-compatible storage that holds uploads.
  const storageCdnUrl = provision(variable({ name: "STORAGE_CDN_URL" })); // CDN base URL that serves uploaded files.
  const graphhopperApiKey = provision(variable.secret({ name: "GRAPHHOPPER_API_KEY" })); // Authenticates routing requests to the Graphhopper API.
  const osrmBaseUrl = provision(variable({ name: "OSRM_BASE_URL" })); // Base URL of the OSRM routing engine.
  const valhallaBaseUrl = provision(variable({ name: "VALHALLA_BASE_URL" })); // Base URL of the Valhalla routing engine.

  provision(service, {
    deps: { db },
    input: {
      nextAuthSecret,
      nextAuthUrl,
      recaptchaSecretKey,
      smtpHost,
      smtpPort,
      smtpUser,
      smtpPass,
      smtpFrom,
      smtpSender,
      storageRegion,
      storageEndpoint,
      storageAccessKeyId,
      storageSecretAccessKey,
      storageBucket,
      storageCdnUrl,
      graphhopperApiKey,
      osrmBaseUrl,
      valhallaBaseUrl,
    },
  });
});
