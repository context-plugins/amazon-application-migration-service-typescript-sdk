import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type UpdateReplicationConfigurationTemplateRequest = {
  /** Update replication configuration template template ID request. */
  replicationConfigurationTemplateId: string;
  /** Update replication configuration template ARN request. */
  arn?: string;
  /** Update replication configuration template Staging Area subnet ID request. */
  stagingAreaSubnetId?: string;
  /**
   * Update replication configuration template associate default Application Migration Service
   * Security group request.
   */
  associateDefaultSecurityGroup?: boolean;
  /** Update replication configuration template Replication Server Security groups IDs request. */
  replicationServersSecurityGroupsIDs?: string[];
  /** Update replication configuration template Replication Server instance type request. */
  replicationServerInstanceType?: string;
  /** Update replication configuration template use dedicated Replication Server request. */
  useDedicatedReplicationServer?: boolean;
  /** Update replication configuration template use default large Staging Disk type request. */
  defaultLargeStagingDiskType?: string;
  /** Update replication configuration template EBS encryption request. */
  ebsEncryption?: string;
  /** Update replication configuration template EBS encryption key ARN request. */
  ebsEncryptionKeyArn?: string;
  /** Update replication configuration template bandwidth throttling request. */
  bandwidthThrottling?: number;
  /** Update replication configuration template data plane routing request. */
  dataPlaneRouting?: string;
  /** Update replication configuration template create Public IP request. */
  createPublicIp?: boolean;
  /** Update replication configuration template Staging Area Tags request. */
  stagingAreaTags?: Record<string, string>;
  /** Update replication configuration template use Fips Endpoint request. */
  useFipsEndpoint?: boolean;
  /** Update replication configuration template internet protocol request. */
  internetProtocol?: string;
  /** Update replication configuration template store snapshot on local zone request. */
  storeSnapshotOnLocalZone?: boolean;
  storageConfiguration?: StorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateReplicationConfigurationTemplateRequestSchema: Schema<UpdateReplicationConfigurationTemplateRequest> =
  s.object<UpdateReplicationConfigurationTemplateRequest>(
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
