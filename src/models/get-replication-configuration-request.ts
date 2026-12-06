import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetReplicationConfigurationRequest = {
  /** Request to get Replication Configuration by Source Server ID. */
  sourceServerId: string;
  /** Request to get Replication Configuration by Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReplicationConfigurationRequestSchema: Schema<GetReplicationConfigurationRequest> =
  s.object<GetReplicationConfigurationRequest>(
    {
      sourceServerId: s.string(),
      accountId: s.optional(s.string()),
      _keysMap: {
        sourceServerId: "sourceServerID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
