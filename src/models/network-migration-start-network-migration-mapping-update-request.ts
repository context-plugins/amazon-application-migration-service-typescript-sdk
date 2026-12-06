import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  startNetworkMigrationMappingUpdateConstructSchema,
  type StartNetworkMigrationMappingUpdateConstruct,
} from "./start-network-migration-mapping-update-construct.js";
import {
  startNetworkMigrationMappingUpdateSegmentSchema,
  type StartNetworkMigrationMappingUpdateSegment,
} from "./start-network-migration-mapping-update-segment.js";

export type NetworkMigrationStartNetworkMigrationMappingUpdateRequest = {
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId: string;
  /** A list of construct updates to apply. */
  constructs?: StartNetworkMigrationMappingUpdateConstruct[];
  /** A list of segment updates to apply. */
  segments?: StartNetworkMigrationMappingUpdateSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationStartNetworkMigrationMappingUpdateRequestSchema: Schema<NetworkMigrationStartNetworkMigrationMappingUpdateRequest> =
  s.object<NetworkMigrationStartNetworkMigrationMappingUpdateRequest>(
    {
      networkMigrationExecutionId: s.string(),
      networkMigrationDefinitionId: s.string(),
      constructs: s.optional(s.array(s.lazy(() => startNetworkMigrationMappingUpdateConstructSchema))),
      segments: s.optional(s.array(s.lazy(() => startNetworkMigrationMappingUpdateSegmentSchema))),
      _keysMap: {
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
