import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveSourceServerActionRequest = {
  /** Source server ID of the post migration custom action to remove. */
  sourceServerId: string;
  /** Source server post migration custom action ID to remove. */
  actionId: string;
  /** Source server post migration account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeSourceServerActionRequestSchema: Schema<RemoveSourceServerActionRequest> =
  s.object<RemoveSourceServerActionRequest>(
    {
      sourceServerId: s.string(),
      actionId: s.string(),
      accountId: s.optional(s.string()),
      _keysMap: {
        sourceServerId: "sourceServerID",
        actionId: "actionID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
