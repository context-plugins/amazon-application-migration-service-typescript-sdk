import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type CreateReplicationConfigurationTemplateRequest = {
  /**
   * Request to configure the Staging Area subnet ID during Replication Settings template creation.
   */
  stagingAreaSubnetId: string;
  /**
   * Request to associate the default Application Migration Service Security group with the
   * Replication Settings template.
   */
  associateDefaultSecurityGroup: boolean;
  /**
   * Request to configure the Replication Server Security group ID during Replication Settings
   * template creation.
   */
  replicationServersSecurityGroupsIDs: string[];
  /**
   * Request to configure the Replication Server instance type during Replication Settings template
   * creation.
   */
  replicationServerInstanceType: string;
  /** Request to use Dedicated Replication Servers during Replication Settings template creation. */
  useDedicatedReplicationServer: boolean;
  /**
   * Request to configure the default large staging disk EBS volume type during Replication Settings
   * template creation.
   */
  defaultLargeStagingDiskType: string;
  /** Request to configure EBS encryption during Replication Settings template creation. */
  ebsEncryption: string;
  /** Request to configure an EBS encryption key during Replication Settings template creation. */
  ebsEncryptionKeyArn?: string;
  /** Request to configure bandwidth throttling during Replication Settings template creation. */
  bandwidthThrottling: number;
  /** Request to configure data plane routing during Replication Settings template creation. */
  dataPlaneRouting: string;
  /** Request to create Public IP during Replication Settings template creation. */
  createPublicIp: boolean;
  /** Request to configure Staging Area tags during Replication Settings template creation. */
  stagingAreaTags: Record<string, string>;
  /** Request to use Fips Endpoint during Replication Settings template creation. */
  useFipsEndpoint?: boolean;
  /** Request to configure tags during Replication Settings template creation. */
  tags?: Record<string, string>;
  /** Request to configure the internet protocol to IPv4 or IPv6. */
  internetProtocol?: string;
  /** Request to store snapshot on local zone during Replication Settings template creation. */
  storeSnapshotOnLocalZone?: boolean;
  storageConfiguration?: StorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReplicationConfigurationTemplateRequestSchema: Schema<CreateReplicationConfigurationTemplateRequest> =
  s.object<CreateReplicationConfigurationTemplateRequest>(
    {
      stagingAreaSubnetId: s.string(),
      associateDefaultSecurityGroup: s.boolean(),
      replicationServersSecurityGroupsIDs: s.array(s.string()),
      replicationServerInstanceType: s.string(),
      useDedicatedReplicationServer: s.boolean(),
      defaultLargeStagingDiskType: s.string(),
      ebsEncryption: s.string(),
      ebsEncryptionKeyArn: s.optional(s.string()),
      bandwidthThrottling: s.int(),
      dataPlaneRouting: s.string(),
      createPublicIp: s.boolean(),
      stagingAreaTags: s.record(s.string(), s.string()),
      useFipsEndpoint: s.optional(s.boolean()),
      tags: s.optional(s.record(s.string(), s.string())),
      internetProtocol: s.optional(s.string()),
      storeSnapshotOnLocalZone: s.optional(s.boolean()),
      storageConfiguration: s.optional(s.lazy(() => storageConfigurationSchema)),
      _keysMap: {
        createPublicIp: "createPublicIP",
      },
    },
    { additionalProperties: s.json() },
  );
