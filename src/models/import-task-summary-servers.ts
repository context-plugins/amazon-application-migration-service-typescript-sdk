import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportTaskSummaryServers = {
  /** Import task summary servers created count. */
  createdCount?: number;
  /** Import task summary servers modified count. */
  modifiedCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importTaskSummaryServersSchema: Schema<ImportTaskSummaryServers> =
  s.object<ImportTaskSummaryServers>(
    {
      createdCount: s.optional(s.int()),
      modifiedCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
