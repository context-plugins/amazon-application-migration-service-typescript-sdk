import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportTaskSummary = {
  /** Export task summary servers count. */
  serversCount?: number;
  /** Export task summary applications count. */
  applicationsCount?: number;
  /** Export task summary waves count. */
  wavesCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTaskSummarySchema: Schema<ExportTaskSummary> = s.object<ExportTaskSummary>(
  {
    serversCount: s.optional(s.int()),
    applicationsCount: s.optional(s.int()),
    wavesCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
