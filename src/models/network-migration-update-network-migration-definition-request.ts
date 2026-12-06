import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cidrMappingSchema, type CidrMapping } from "./cidr-mapping.js";
import { sourceConfigurationSchema, type SourceConfiguration } from "./source-configuration.js";
import { targetNetworkUpdateSchema, type TargetNetworkUpdate } from "./target-network-update.js";
import {
  targetS3ConfigurationUpdateSchema,
  type TargetS3ConfigurationUpdate,
} from "./target-s3-configuration-update.js";

export type NetworkMigrationUpdateNetworkMigrationDefinitionRequest = {
  /** The unique identifier of the network migration definition to update. */
  networkMigrationDefinitionId: string;
  /** The updated name of the network migration definition. */
  name?: string;
  /** The updated description of the network migration definition. */
  description?: string;
  /** The updated list of source configurations. */
  sourceConfigurations?: SourceConfiguration[];
  targetS3Configuration?: TargetS3ConfigurationUpdate;
  targetNetwork?: TargetNetworkUpdate;
  /** The updated target deployment configuration. */
  targetDeployment?: string;
  /**
   * Updates whether the migration creates new target VPCs or uses existing ones. Set to
   * USE_EXISTING to migrate into existing VPCs in the target account, or to CREATE_NEW to provision
   * new target VPCs.
   */
  vpcProvisioningStrategy?: string;
  /**
   * The updated list of CIDR mappings that map original source CIDR ranges to updated target CIDR
   * ranges. CIDR mappings can be provided only when vpcProvisioningStrategy is set to USE_EXISTING.
   */
  cidrMappings?: CidrMapping[];
  /** The updated scope tags for the network migration definition. */
  scopeTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationUpdateNetworkMigrationDefinitionRequestSchema: Schema<NetworkMigrationUpdateNetworkMigrationDefinitionRequest> =
  s.object<NetworkMigrationUpdateNetworkMigrationDefinitionRequest>(
    {
      networkMigrationDefinitionId: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      sourceConfigurations: s.optional(s.array(s.lazy(() => sourceConfigurationSchema))),
      targetS3Configuration: s.optional(s.lazy(() => targetS3ConfigurationUpdateSchema)),
      targetNetwork: s.optional(s.lazy(() => targetNetworkUpdateSchema)),
      targetDeployment: s.optional(s.string()),
      vpcProvisioningStrategy: s.optional(s.string()),
      cidrMappings: s.optional(s.array(s.lazy(() => cidrMappingSchema))),
      scopeTags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
