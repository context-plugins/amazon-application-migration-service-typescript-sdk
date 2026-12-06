import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cidrMappingSchema, type CidrMapping } from "./cidr-mapping.js";
import { sourceConfigurationSchema, type SourceConfiguration } from "./source-configuration.js";
import { targetNetworkSchema, type TargetNetwork } from "./target-network.js";
import { targetS3ConfigurationSchema, type TargetS3Configuration } from "./target-s3-configuration.js";

export type NetworkMigrationDefinition = {
  /** The Amazon Resource Name (ARN) of the network migration definition. */
  arn?: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId?: string;
  /** The name of the network migration definition. */
  name?: string;
  /** A description of the network migration definition. */
  description?: string;
  /** A list of source configurations for the network migration. */
  sourceConfigurations?: SourceConfiguration[];
  targetS3Configuration?: TargetS3Configuration;
  targetNetwork?: TargetNetwork;
  /** The target deployment configuration for the migrated network. */
  targetDeployment?: string;
  /**
   * Indicates whether the migration creates new target VPCs or uses existing ones. CREATE_NEW
   * provisions new target VPCs; USE_EXISTING migrates into existing VPCs in the target account.
   */
  vpcProvisioningStrategy?: string;
  /**
   * A list of CIDR mappings that map original source CIDR ranges to updated target CIDR ranges.
   * CIDR mappings apply only when vpcProvisioningStrategy is set to USE_EXISTING.
   */
  cidrMappings?: CidrMapping[];
  /** The timestamp when the network migration definition was created. */
  createdAt?: string;
  /** The timestamp when the network migration definition was last updated. */
  updatedAt?: string;
  /** Tags assigned to the network migration definition. */
  tags?: Record<string, string>;
  /** Scope tags for the network migration definition. */
  scopeTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationDefinitionSchema: Schema<NetworkMigrationDefinition> =
  s.object<NetworkMigrationDefinition>(
    {
      arn: s.optional(s.string()),
      networkMigrationDefinitionId: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      sourceConfigurations: s.optional(s.array(s.lazy(() => sourceConfigurationSchema))),
      targetS3Configuration: s.optional(s.lazy(() => targetS3ConfigurationSchema)),
      targetNetwork: s.optional(s.lazy(() => targetNetworkSchema)),
      targetDeployment: s.optional(s.string()),
      vpcProvisioningStrategy: s.optional(s.string()),
      cidrMappings: s.optional(s.array(s.lazy(() => cidrMappingSchema))),
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      scopeTags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
