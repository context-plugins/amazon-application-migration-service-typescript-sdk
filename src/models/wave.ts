import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { waveAggregatedStatusSchema, type WaveAggregatedStatus } from "./wave-aggregated-status.js";

export type Wave = {
  /** Wave ID. */
  waveId?: string;
  /** Wave ARN. */
  arn?: string;
  /** Wave name. */
  name?: string;
  /** Wave description. */
  description?: string;
  /** Wave archival status. */
  isArchived?: boolean;
  waveAggregatedStatus?: WaveAggregatedStatus;
  /** Wave creation dateTime. */
  creationDateTime?: string;
  /** Wave last modified dateTime. */
  lastModifiedDateTime?: string;
  /** Wave tags. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const waveSchema: Schema<Wave> = s.object<Wave>(
  {
    waveId: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    isArchived: s.optional(s.boolean()),
    waveAggregatedStatus: s.optional(s.lazy(() => waveAggregatedStatusSchema)),
    creationDateTime: s.optional(s.string()),
    lastModifiedDateTime: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      waveId: "waveID",
    },
  },
  { additionalProperties: s.json() },
);
