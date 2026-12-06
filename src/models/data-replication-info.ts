import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataReplicationErrorSchema, type DataReplicationError } from "./data-replication-error.js";
import {
  dataReplicationInfoReplicatedDiskSchema,
  type DataReplicationInfoReplicatedDisk,
} from "./data-replication-info-replicated-disk.js";
import {
  dataReplicationInitiationSchema,
  type DataReplicationInitiation,
} from "./data-replication-initiation.js";

export type DataReplicationInfo = {
  /** Request to query data replication lag duration. */
  lagDuration?: string;
  /** Request to query the time when data replication will be complete. */
  etaDateTime?: string;
  /** Request to query disks replicated. */
  replicatedDisks?: DataReplicationInfoReplicatedDisk[];
  /** Request to query the data replication state. */
  dataReplicationState?: string;
  dataReplicationInitiation?: DataReplicationInitiation;
  dataReplicationError?: DataReplicationError;
  /** Request to query data replication last snapshot time. */
  lastSnapshotDateTime?: string;
  /** Replication server instance ID. */
  replicatorId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataReplicationInfoSchema: Schema<DataReplicationInfo> = s.object<DataReplicationInfo>(
  {
    lagDuration: s.optional(s.string()),
    etaDateTime: s.optional(s.string()),
    replicatedDisks: s.optional(s.array(s.lazy(() => dataReplicationInfoReplicatedDiskSchema))),
    dataReplicationState: s.optional(s.string()),
    dataReplicationInitiation: s.optional(s.lazy(() => dataReplicationInitiationSchema)),
    dataReplicationError: s.optional(s.lazy(() => dataReplicationErrorSchema)),
    lastSnapshotDateTime: s.optional(s.string()),
    replicatorId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
