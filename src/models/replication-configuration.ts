import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationConfigurationReplicatedDiskSchema,
  type ReplicationConfigurationReplicatedDisk,
} from "./replication-configuration-replicated-disk.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type ReplicationConfiguration = {
  /** Replication Configuration Source Server ID. */
  sourceServerId?: string;
  /** Replication Configuration name. */
  name?: string;
  /** Replication Configuration Staging Area subnet ID. */
  stagingAreaSubnetId?: string;
  /** Replication Configuration associate default Application Migration Service Security Group. */
  associateDefaultSecurityGroup?: boolean;
  /** Replication Configuration Replication Server Security Group IDs. */
  replicationServersSecurityGroupsIDs?: string[];
  /** Replication Configuration Replication Server instance type. */
  replicationServerInstanceType?: string;
  /** Replication Configuration use Dedicated Replication Server. */
  useDedicatedReplicationServer?: boolean;
  /** Replication Configuration use default large Staging Disks. */
  defaultLargeStagingDiskType?: string;
  /** Replication Configuration replicated disks. */
  replicatedDisks?: ReplicationConfigurationReplicatedDisk[];
  /** Replication Configuration EBS encryption. */
  ebsEncryption?: string;
  /** Replication Configuration EBS encryption key ARN. */
  ebsEncryptionKeyArn?: string;
  /** Replication Configuration set bandwidth throttling. */
  bandwidthThrottling?: number;
  /** Replication Configuration data plane routing. */
  dataPlaneRouting?: string;
  /** Replication Configuration create Public IP. */
  createPublicIp?: boolean;
  /** Replication Configuration Staging Area tags. */
  stagingAreaTags?: Record<string, string>;
  /** Replication Configuration use Fips Endpoint. */
  useFipsEndpoint?: boolean;
  /** Replication Configuration internet protocol. */
  internetProtocol?: string;
  /** Replication Configuration store snapshot on local zone. */
  storeSnapshotOnLocalZone?: boolean;
  storageConfiguration?: StorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationConfigurationSchema: Schema<ReplicationConfiguration> =
  s.object<ReplicationConfiguration>(
    {
      sourceServerId: s.optional(s.string()),
      name: s.optional(s.string()),
      stagingAreaSubnetId: s.optional(s.string()),
      associateDefaultSecurityGroup: s.optional(s.boolean()),
      replicationServersSecurityGroupsIDs: s.optional(s.array(s.string())),
      replicationServerInstanceType: s.optional(s.string()),
      useDedicatedReplicationServer: s.optional(s.boolean()),
      defaultLargeStagingDiskType: s.optional(s.string()),
      replicatedDisks: s.optional(s.array(s.lazy(() => replicationConfigurationReplicatedDiskSchema))),
      ebsEncryption: s.optional(s.string()),
      ebsEncryptionKeyArn: s.optional(s.string()),
      bandwidthThrottling: s.optional(s.int()),
      dataPlaneRouting: s.optional(s.string()),
      createPublicIp: s.optional(s.boolean()),
      stagingAreaTags: s.optional(s.record(s.string(), s.string())),
      useFipsEndpoint: s.optional(s.boolean()),
      internetProtocol: s.optional(s.string()),
      storeSnapshotOnLocalZone: s.optional(s.boolean()),
      storageConfiguration: s.optional(s.lazy(() => storageConfigurationSchema)),
      _keysMap: {
        sourceServerId: "sourceServerID",
        createPublicIp: "createPublicIP",
      },
    },
    { additionalProperties: s.json() },
  );
