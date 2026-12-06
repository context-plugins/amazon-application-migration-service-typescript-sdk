import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartCutoverRequest = {
  /** Start Cutover by Source Server IDs. */
  sourceServerIDs: string[];
  /** Start Cutover by Tags. */
  tags?: Record<string, string>;
  /** Start Cutover by Account IDs */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCutoverRequestSchema: Schema<StartCutoverRequest> = s.object<StartCutoverRequest>(
  {
    sourceServerIDs: s.array(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    accountId: s.optional(s.string()),
    _keysMap: {
      accountId: "accountID",
    },
  },
  { additionalProperties: s.json() },
);
