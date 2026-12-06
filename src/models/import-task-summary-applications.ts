import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportTaskSummaryApplications = {
  /** Import task summary applications created count. */
  createdCount?: number;
  /** Import task summary applications modified count. */
  modifiedCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importTaskSummaryApplicationsSchema: Schema<ImportTaskSummaryApplications> =
  s.object<ImportTaskSummaryApplications>(
    {
      createdCount: s.optional(s.int()),
      modifiedCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
