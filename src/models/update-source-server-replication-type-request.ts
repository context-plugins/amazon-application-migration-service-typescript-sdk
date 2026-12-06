import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSourceServerReplicationTypeRequest = {
  /** ID of source server on which to update replication type. */
  sourceServerId: string;
  /** Replication type to which to update source server. */
  replicationType: string;
  /** Account ID on which to update replication type. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSourceServerReplicationTypeRequestSchema: Schema<UpdateSourceServerReplicationTypeRequest> =
  s.object<UpdateSourceServerReplicationTypeRequest>(
    {
      sourceServerId: s.string(),
      replicationType: s.string(),
      accountId: s.optional(s.string()),
      _keysMap: {
        sourceServerId: "sourceServerID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
