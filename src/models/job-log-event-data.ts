import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobLogEventData = {
  /** Job Event Source Server ID. */
  sourceServerId?: string;
  /** Job Event conversion Server ID. */
  conversionServerId?: string;
  /** Job Event Target instance ID. */
  targetInstanceId?: string;
  /** Job error. */
  rawError?: string;
  /** Retries for this operation. */
  attemptCount?: number;
  /** The maximum number of retries that will be attempted if this operation failed. */
  maxAttemptsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobLogEventDataSchema: Schema<JobLogEventData> = s.object<JobLogEventData>(
  {
    sourceServerId: s.optional(s.string()),
    conversionServerId: s.optional(s.string()),
    targetInstanceId: s.optional(s.string()),
    rawError: s.optional(s.string()),
    attemptCount: s.optional(s.int()),
    maxAttemptsCount: s.optional(s.int()),
    _keysMap: {
      sourceServerId: "sourceServerID",
      conversionServerId: "conversionServerID",
      targetInstanceId: "targetInstanceID",
    },
  },
  { additionalProperties: s.json() },
);
