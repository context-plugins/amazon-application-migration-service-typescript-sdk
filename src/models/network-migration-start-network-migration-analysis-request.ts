import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationStartNetworkMigrationAnalysisRequest = {
  /** The unique identifier of the network migration execution to analyze. */
  networkMigrationExecutionId: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationStartNetworkMigrationAnalysisRequestSchema: Schema<NetworkMigrationStartNetworkMigrationAnalysisRequest> =
  s.object<NetworkMigrationStartNetworkMigrationAnalysisRequest>(
    {
      networkMigrationExecutionId: s.string(),
      networkMigrationDefinitionId: s.string(),
      _keysMap: {
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
