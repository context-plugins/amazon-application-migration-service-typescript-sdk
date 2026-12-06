import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationUpdateNetworkMigrationMapperSegmentRequest = {
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId: string;
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId: string;
  /** The unique identifier of the segment to update. */
  segmentId: string;
  /** The updated scope tags for the segment. */
  scopeTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationUpdateNetworkMigrationMapperSegmentRequestSchema: Schema<NetworkMigrationUpdateNetworkMigrationMapperSegmentRequest> =
  s.object<NetworkMigrationUpdateNetworkMigrationMapperSegmentRequest>(
    {
      networkMigrationDefinitionId: s.string(),
      networkMigrationExecutionId: s.string(),
      segmentId: s.string(),
      scopeTags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
        networkMigrationExecutionId: "networkMigrationExecutionID",
        segmentId: "segmentID",
      },
    },
    { additionalProperties: s.json() },
  );
