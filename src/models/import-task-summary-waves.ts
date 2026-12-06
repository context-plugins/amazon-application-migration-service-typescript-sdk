import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportTaskSummaryWaves = {
  /** Import task summary waves created count. */
  createdCount?: number;
  /** Import task summary waves modified count. */
  modifiedCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importTaskSummaryWavesSchema: Schema<ImportTaskSummaryWaves> = s.object<ImportTaskSummaryWaves>(
  {
    createdCount: s.optional(s.int()),
    modifiedCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
