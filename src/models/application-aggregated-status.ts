import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationAggregatedStatus = {
  /** Application aggregated status last update dateTime. */
  lastUpdateDateTime?: string;
  /** Application aggregated status health status. */
  healthStatus?: string;
  /** Application aggregated status progress status. */
  progressStatus?: string;
  /** Application aggregated status total source servers amount. */
  totalSourceServers?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationAggregatedStatusSchema: Schema<ApplicationAggregatedStatus> =
  s.object<ApplicationAggregatedStatus>(
    {
      lastUpdateDateTime: s.optional(s.string()),
      healthStatus: s.optional(s.string()),
      progressStatus: s.optional(s.string()),
      totalSourceServers: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
