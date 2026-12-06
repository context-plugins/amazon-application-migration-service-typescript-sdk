import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationStartNetworkMigrationCodeGenerationRequest = {
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId: string;
  /** The output format types for code generation, such as CloudFormation or Terraform. */
  codeGenerationOutputFormatTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationStartNetworkMigrationCodeGenerationRequestSchema: Schema<NetworkMigrationStartNetworkMigrationCodeGenerationRequest> =
  s.object<NetworkMigrationStartNetworkMigrationCodeGenerationRequest>(
    {
      networkMigrationExecutionId: s.string(),
      networkMigrationDefinitionId: s.string(),
      codeGenerationOutputFormatTypes: s.optional(s.array(s.string())),
      _keysMap: {
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
