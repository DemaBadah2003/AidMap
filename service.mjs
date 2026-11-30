import { compute } from "@prisma/composer-prisma-cloud";
import nextjsBuild from "@prisma/composer/nextjs";
import { postgres, dataContract } from "@prisma/composer-prisma-cloud/orm";
import { field, secretString } from "@prisma/composer/arktype";
import { type } from "arktype";
import contractJson from "./prisma/client/contract.json" with { type: "json" };

export default compute({
  name: "web",
  deps: { db: postgres(dataContract(contractJson)) },
  input: type({
    nextAuthSecret: secretString(),
    "nextAuthUrl?": field(type("string")),
    "recaptchaSecretKey?": secretString(),
    "smtpHost?": field(type("string")),
    "smtpPort?": field(type("string")),
    "smtpUser?": field(type("string")),
    "smtpPass?": secretString(),
    "smtpFrom?": field(type("string")),
    "smtpSender?": field(type("string")),
    "storageRegion?": field(type("string")),
    "storageEndpoint?": field(type("string")),
    "storageAccessKeyId?": secretString(),
    "storageSecretAccessKey?": secretString(),
    "storageBucket?": field(type("string")),
    "storageCdnUrl?": field(type("string")),
    "graphhopperApiKey?": secretString(),
    "osrmBaseUrl?": field(type("string")),
    "valhallaBaseUrl?": field(type("string")),
  }),
  build: nextjsBuild({ module: import.meta.url, appDir: "." }),
});
