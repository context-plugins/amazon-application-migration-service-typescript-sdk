import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSourceServerRequest = {
  /** Request to delete Source Server from service by Server ID. */
  sourceServerId: string;
  /** Request to delete Source Server from service by Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSourceServerRequestSchema: Schema<DeleteSourceServerRequest> =
  s.object<DeleteSourceServerRequest>(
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
