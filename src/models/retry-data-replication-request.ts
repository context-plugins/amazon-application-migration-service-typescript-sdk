import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetryDataReplicationRequest = {
  /** Retry data replication for Source Server ID. */
  sourceServerId: string;
  /** Retry data replication for Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryDataReplicationRequestSchema: Schema<RetryDataReplicationRequest> =
  s.object<RetryDataReplicationRequest>(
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
