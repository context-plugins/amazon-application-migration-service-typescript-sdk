import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationDeleteNetworkMigrationDefinitionRequest = {
  /** The unique identifier of the network migration definition to delete. */
  networkMigrationDefinitionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationDeleteNetworkMigrationDefinitionRequestSchema: Schema<NetworkMigrationDeleteNetworkMigrationDefinitionRequest> =
  s.object<NetworkMigrationDeleteNetworkMigrationDefinitionRequest>(
    {
      networkMigrationDefinitionId: s.string(),
      _keysMap: {
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
