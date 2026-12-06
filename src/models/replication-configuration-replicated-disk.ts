import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationConfigurationReplicatedDisk = {
  /** Replication Configuration replicated disk device name. */
  deviceName?: string;
  /** Replication Configuration replicated disk boot disk. */
  isBootDisk?: boolean;
  /** Replication Configuration replicated disk staging disk type. */
  stagingDiskType?: string;
  /** Replication Configuration replicated disk IOPs. */
  iops?: number;
  /** Replication Configuration replicated disk throughput. */
  throughput?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationConfigurationReplicatedDiskSchema: Schema<ReplicationConfigurationReplicatedDisk> =
  s.object<ReplicationConfigurationReplicatedDisk>(
    {
      deviceName: s.optional(s.string()),
      isBootDisk: s.optional(s.boolean()),
      stagingDiskType: s.optional(s.string()),
      iops: s.optional(s.int()),
      throughput: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
