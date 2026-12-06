import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TerminateTargetInstancesRequest = {
  /** Terminate Target instance by Source Server IDs. */
  sourceServerIDs: string[];
  /** Terminate Target instance by Tags. */
  tags?: Record<string, string>;
  /** Terminate Target instance by Account ID */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const terminateTargetInstancesRequestSchema: Schema<TerminateTargetInstancesRequest> =
  s.object<TerminateTargetInstancesRequest>(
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
