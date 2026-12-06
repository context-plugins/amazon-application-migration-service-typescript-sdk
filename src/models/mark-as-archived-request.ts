import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MarkAsArchivedRequest = {
  /** Mark as archived by Source Server ID. */
  sourceServerId: string;
  /** Mark as archived by Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const markAsArchivedRequestSchema: Schema<MarkAsArchivedRequest> = s.object<MarkAsArchivedRequest>(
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
