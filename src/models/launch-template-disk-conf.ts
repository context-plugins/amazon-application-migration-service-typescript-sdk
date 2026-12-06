import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplateDiskConf = {
  /** Launch template disk volume type configuration. */
  volumeType?: string;
  /** Launch template disk iops configuration. */
  iops?: number;
  /** Launch template disk throughput configuration. */
  throughput?: number;
  /** Launch template disk volume initialization rate configuration. */
  volumeInitializationRate?: number;
  /** Launch template disk delete on termination configuration. */
  deleteOnTermination?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateDiskConfSchema: Schema<LaunchTemplateDiskConf> = s.object<LaunchTemplateDiskConf>(
  {
    volumeType: s.optional(s.string()),
    iops: s.optional(s.int()),
    throughput: s.optional(s.int()),
    volumeInitializationRate: s.optional(s.int()),
    deleteOnTermination: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
