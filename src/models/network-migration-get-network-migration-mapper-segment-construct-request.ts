import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationGetNetworkMigrationMapperSegmentConstructRequest = {
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId: string;
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId: string;
  /** The unique identifier of the mapper segment. */
  segmentId: string;
  /** The unique identifier of the construct within the segment. */
  constructId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationGetNetworkMigrationMapperSegmentConstructRequestSchema: Schema<NetworkMigrationGetNetworkMigrationMapperSegmentConstructRequest> =
  s.object<NetworkMigrationGetNetworkMigrationMapperSegmentConstructRequest>(
    {
      networkMigrationDefinitionId: s.string(),
      networkMigrationExecutionId: s.string(),
      segmentId: s.string(),
      constructId: s.string(),
      _keysMap: {
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
        networkMigrationExecutionId: "networkMigrationExecutionID",
        segmentId: "segmentID",
        constructId: "constructID",
      },
    },
    { additionalProperties: s.json() },
  );
