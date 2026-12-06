import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WaveAggregatedStatus = {
  /** Wave aggregated status last update dateTime. */
  lastUpdateDateTime?: string;
  /** DateTime marking when the first source server in the wave started replication. */
  replicationStartedDateTime?: string;
  /** Wave aggregated status health status. */
  healthStatus?: string;
  /** Wave aggregated status progress status. */
  progressStatus?: string;
  /** Wave aggregated status total applications amount. */
  totalApplications?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const waveAggregatedStatusSchema: Schema<WaveAggregatedStatus> = s.object<WaveAggregatedStatus>(
  {
    lastUpdateDateTime: s.optional(s.string()),
    replicationStartedDateTime: s.optional(s.string()),
    healthStatus: s.optional(s.string()),
    progressStatus: s.optional(s.string()),
    totalApplications: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
