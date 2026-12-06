import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationGetNetworkMigrationDefinitionRequest = {
  /** The unique identifier of the network migration definition to retrieve. */
  networkMigrationDefinitionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationGetNetworkMigrationDefinitionRequestSchema: Schema<NetworkMigrationGetNetworkMigrationDefinitionRequest> =
  s.object<NetworkMigrationGetNetworkMigrationDefinitionRequest>(
    {
      networkMigrationDefinitionId: s.string(),
      _keysMap: {
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
