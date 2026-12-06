import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type ReplicationConfigurationTemplate = {
  /** Replication Configuration template ID. */
  replicationConfigurationTemplateId: string;
  /** Replication Configuration template ARN. */
  arn?: string;
  /** Replication Configuration template Staging Area subnet ID. */
  stagingAreaSubnetId?: string;
  /**
   * Replication Configuration template associate default Application Migration Service Security
   * group.
   */
  associateDefaultSecurityGroup?: boolean;
  /** Replication Configuration template server Security Groups IDs. */
  replicationServersSecurityGroupsIDs?: string[];
  /** Replication Configuration template server instance type. */
  replicationServerInstanceType?: string;
  /** Replication Configuration template use Dedicated Replication Server. */
  useDedicatedReplicationServer?: boolean;
  /** Replication Configuration template use default large Staging Disk type. */
  defaultLargeStagingDiskType?: string;
  /** Replication Configuration template EBS encryption. */
  ebsEncryption?: string;
  /** Replication Configuration template EBS encryption key ARN. */
  ebsEncryptionKeyArn?: string;
  /** Replication Configuration template bandwidth throttling. */
  bandwidthThrottling?: number;
  /** Replication Configuration template data plane routing. */
  dataPlaneRouting?: string;
  /** Replication Configuration template create Public IP. */
  createPublicIp?: boolean;
  /** Replication Configuration template Staging Area Tags. */
  stagingAreaTags?: Record<string, string>;
  /** Replication Configuration template use Fips Endpoint. */
  useFipsEndpoint?: boolean;
  /** Replication Configuration template Tags. */
  tags?: Record<string, string>;
  /** Replication Configuration template internet protocol. */
  internetProtocol?: string;
  /** Replication Configuration template store snapshot on local zone. */
  storeSnapshotOnLocalZone?: boolean;
  storageConfiguration?: StorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationConfigurationTemplateSchema: Schema<ReplicationConfigurationTemplate> =
  s.object<ReplicationConfigurationTemplate>(
    {
      replicationConfigurationTemplateId: s.string(),
      arn: s.optional(s.string()),
      stagingAreaSubnetId: s.optional(s.string()),
      associateDefaultSecurityGroup: s.optional(s.boolean()),
      replicationServersSecurityGroupsIDs: s.optional(s.array(s.string())),
      replicationServerInstanceType: s.optional(s.string()),
      useDedicatedReplicationServer: s.optional(s.boolean()),
      defaultLargeStagingDiskType: s.optional(s.string()),
      ebsEncryption: s.optional(s.string()),
      ebsEncryptionKeyArn: s.optional(s.string()),
      bandwidthThrottling: s.optional(s.int()),
      dataPlaneRouting: s.optional(s.string()),
      createPublicIp: s.optional(s.boolean()),
      stagingAreaTags: s.optional(s.record(s.string(), s.string())),
      useFipsEndpoint: s.optional(s.boolean()),
      tags: s.optional(s.record(s.string(), s.string())),
      internetProtocol: s.optional(s.string()),
      storeSnapshotOnLocalZone: s.optional(s.boolean()),
      storageConfiguration: s.optional(s.lazy(() => storageConfigurationSchema)),
      _keysMap: {
        replicationConfigurationTemplateId: "replicationConfigurationTemplateID",
        createPublicIp: "createPublicIP",
      },
    },
    { additionalProperties: s.json() },
  );
