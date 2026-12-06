import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listNetworkMigrationMapperSegmentConstructsFiltersSchema,
  type ListNetworkMigrationMapperSegmentConstructsFilters,
} from "./list-network-migration-mapper-segment-constructs-filters.js";

export type NetworkMigrationListNetworkMigrationMapperSegmentConstructsRequest = {
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId: string;
  /** The unique identifier of the segment to list constructs for. */
  segmentId: string;
  filters?: ListNetworkMigrationMapperSegmentConstructsFilters;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationListNetworkMigrationMapperSegmentConstructsRequestSchema: Schema<NetworkMigrationListNetworkMigrationMapperSegmentConstructsRequest> =
  s.object<NetworkMigrationListNetworkMigrationMapperSegmentConstructsRequest>(
    {
      networkMigrationExecutionId: s.string(),
      networkMigrationDefinitionId: s.string(),
      segmentId: s.string(),
      filters: s.optional(s.lazy(() => listNetworkMigrationMapperSegmentConstructsFiltersSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
        segmentId: "segmentID",
      },
    },
    { additionalProperties: s.json() },
  );
