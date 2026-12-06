import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApplicationRequest = {
  /** Application ID. */
  applicationId: string;
  /** Application name. */
  name?: string;
  /** Application description. */
  description?: string;
  /** Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApplicationRequestSchema: Schema<UpdateApplicationRequest> =
  s.object<UpdateApplicationRequest>(
    {
      applicationId: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      accountId: s.optional(s.string()),
      _keysMap: {
        applicationId: "applicationID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
