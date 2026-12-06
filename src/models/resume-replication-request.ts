import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResumeReplicationRequest = {
  /** Resume Replication Request source server ID. */
  sourceServerId: string;
  /** Resume Replication Request account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resumeReplicationRequestSchema: Schema<ResumeReplicationRequest> =
  s.object<ResumeReplicationRequest>(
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
