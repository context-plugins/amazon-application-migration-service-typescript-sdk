import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartTestRequest = {
  /** Start Test for Source Server IDs. */
  sourceServerIDs: string[];
  /** Start Test by Tags. */
  tags?: Record<string, string>;
  /** Start Test for Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startTestRequestSchema: Schema<StartTestRequest> = s.object<StartTestRequest>(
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
