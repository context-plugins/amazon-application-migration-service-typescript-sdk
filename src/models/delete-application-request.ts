import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteApplicationRequest = {
  /** Application ID. */
  applicationId: string;
  /** Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteApplicationRequestSchema: Schema<DeleteApplicationRequest> =
  s.object<DeleteApplicationRequest>(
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
