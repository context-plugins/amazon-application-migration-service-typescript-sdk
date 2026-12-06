import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateSourceServersRequest = {
  /** Application ID. */
  applicationId: string;
  /** Source server IDs list. */
  sourceServerIDs: string[];
  /** Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSourceServersRequestSchema: Schema<AssociateSourceServersRequest> =
  s.object<AssociateSourceServersRequest>(
    {
      applicationId: s.string(),
      sourceServerIDs: s.array(s.string()),
      accountId: s.optional(s.string()),
      _keysMap: {
        applicationId: "applicationID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
