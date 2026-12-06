import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cidrMappingSchema, type CidrMapping } from "./cidr-mapping.js";
import { sourceConfigurationSchema, type SourceConfiguration } from "./source-configuration.js";
import { targetNetworkSchema, type TargetNetwork } from "./target-network.js";
import { targetS3ConfigurationSchema, type TargetS3Configuration } from "./target-s3-configuration.js";

export type NetworkMigrationCreateNetworkMigrationDefinitionRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** The name of the network migration definition. */
  name: string;
  /** A description of the network migration definition. */
  description?: string;
  /** A list of source configurations for the network migration. */
  sourceConfigurations?: SourceConfiguration[];
  targetS3Configuration: TargetS3Configuration;
  targetNetwork: TargetNetwork;
  /** The target deployment configuration for the migrated network. */
  targetDeployment?: string;
  /**
   * Specifies whether to create new target VPCs or use existing ones. Set to CREATE_NEW to
   * provision new target VPCs as part of the migration, or USE_EXISTING to migrate into existing
   * VPCs in the target account.
   */
  vpcProvisioningStrategy?: string;
  /**
   * A list of CIDR mappings that map original source CIDR ranges to updated target CIDR ranges.
   * CIDR mappings can be provided only when vpcProvisioningStrategy is set to USE_EXISTING.
   */
  cidrMappings?: CidrMapping[];
  /** Tags to assign to the network migration definition. */
  tags?: Record<string, string>;
  /** Scope tags for the network migration definition to control access and organization. */
  scopeTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationCreateNetworkMigrationDefinitionRequestSchema: Schema<NetworkMigrationCreateNetworkMigrationDefinitionRequest> =
  s.object<NetworkMigrationCreateNetworkMigrationDefinitionRequest>(
    {
      clientToken: s.optional(s.string()),
      name: s.string(),
      description: s.optional(s.string()),
      sourceConfigurations: s.optional(s.array(s.lazy(() => sourceConfigurationSchema))),
      targetS3Configuration: targetS3ConfigurationSchema,
      targetNetwork: targetNetworkSchema,
      targetDeployment: s.optional(s.string()),
      vpcProvisioningStrategy: s.optional(s.string()),
      cidrMappings: s.optional(s.array(s.lazy(() => cidrMappingSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
      scopeTags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
