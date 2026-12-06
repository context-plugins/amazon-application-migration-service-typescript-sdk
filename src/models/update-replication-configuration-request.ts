import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationConfigurationReplicatedDiskSchema,
  type ReplicationConfigurationReplicatedDisk,
} from "./replication-configuration-replicated-disk.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type UpdateReplicationConfigurationRequest = {
  /** Update replication configuration Source Server ID request. */
  sourceServerId: string;
  /** Update replication configuration name request. */
  name?: string;
  /** Update replication configuration Staging Area subnet request. */
  stagingAreaSubnetId?: string;
  /**
   * Update replication configuration associate default Application Migration Service Security group
   * request.
   */
  associateDefaultSecurityGroup?: boolean;
  /** Update replication configuration Replication Server Security Groups IDs request. */
  replicationServersSecurityGroupsIDs?: string[];
  /** Update replication configuration Replication Server instance type request. */
  replicationServerInstanceType?: string;
  /** Update replication configuration use dedicated Replication Server request. */
  useDedicatedReplicationServer?: boolean;
  /** Update replication configuration use default large Staging Disk type request. */
  defaultLargeStagingDiskType?: string;
  /** Update replication configuration replicated disks request. */
  replicatedDisks?: ReplicationConfigurationReplicatedDisk[];
  /** Update replication configuration EBS encryption request. */
  ebsEncryption?: string;
  /** Update replication configuration EBS encryption key ARN request. */
  ebsEncryptionKeyArn?: string;
  /** Update replication configuration bandwidth throttling request. */
  bandwidthThrottling?: number;
  /** Update replication configuration data plane routing request. */
  dataPlaneRouting?: string;
  /** Update replication configuration create Public IP request. */
  createPublicIp?: boolean;
  /** Update replication configuration Staging Area Tags request. */
  stagingAreaTags?: Record<string, string>;
  /** Update replication configuration use Fips Endpoint. */
  useFipsEndpoint?: boolean;
  /** Update replication configuration Account ID request. */
  accountId?: string;
  /** Update replication configuration internet protocol. */
  internetProtocol?: string;
  /** Update replication configuration store snapshot on local zone. */
  storeSnapshotOnLocalZone?: boolean;
  storageConfiguration?: StorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateReplicationConfigurationRequestSchema: Schema<UpdateReplicationConfigurationRequest> =
  s.object<UpdateReplicationConfigurationRequest>(
    {
      sourceServerId: s.string(),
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
      accountId: s.optional(s.string()),
      internetProtocol: s.optional(s.string()),
      storeSnapshotOnLocalZone: s.optional(s.boolean()),
      storageConfiguration: s.optional(s.lazy(() => storageConfigurationSchema)),
      _keysMap: {
        sourceServerId: "sourceServerID",
        createPublicIp: "createPublicIP",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
