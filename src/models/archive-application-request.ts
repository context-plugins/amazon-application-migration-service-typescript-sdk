import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ArchiveApplicationRequest = {
  /** Application ID. */
  applicationId: string;
  /** Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archiveApplicationRequestSchema: Schema<ArchiveApplicationRequest> =
  s.object<ArchiveApplicationRequest>(
    {
      applicationId: s.string(),
      accountId: s.optional(s.string()),
      _keysMap: {
        applicationId: "applicationID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
