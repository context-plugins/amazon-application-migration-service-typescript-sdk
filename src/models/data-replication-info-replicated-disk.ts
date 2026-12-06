import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataReplicationInfoReplicatedDisk = {
  /** Request to query device name. */
  deviceName?: string;
  /** Request to query total amount of data replicated in bytes. */
  totalStorageBytes?: number;
  /** Request to query amount of data replicated in bytes. */
  replicatedStorageBytes?: number;
  /** Request to query amount of data rescanned in bytes. */
  rescannedStorageBytes?: number;
  /** Request to query data replication backlog size in bytes. */
  backloggedStorageBytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataReplicationInfoReplicatedDiskSchema: Schema<DataReplicationInfoReplicatedDisk> =
  s.object<DataReplicationInfoReplicatedDisk>(
    {
      deviceName: s.optional(s.string()),
      totalStorageBytes: s.optional(s.int()),
      replicatedStorageBytes: s.optional(s.int()),
      rescannedStorageBytes: s.optional(s.int()),
      backloggedStorageBytes: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
