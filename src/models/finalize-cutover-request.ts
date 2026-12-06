import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinalizeCutoverRequest = {
  /** Request to finalize Cutover by Source Server ID. */
  sourceServerId: string;
  /** Request to finalize Cutover by Source Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finalizeCutoverRequestSchema: Schema<FinalizeCutoverRequest> = s.object<FinalizeCutoverRequest>(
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
