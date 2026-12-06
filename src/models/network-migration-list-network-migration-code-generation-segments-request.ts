import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listNetworkMigrationCodeGenerationSegmentsFiltersSchema,
  type ListNetworkMigrationCodeGenerationSegmentsFilters,
} from "./list-network-migration-code-generation-segments-filters.js";

export type NetworkMigrationListNetworkMigrationCodeGenerationSegmentsRequest = {
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId: string;
  filters?: ListNetworkMigrationCodeGenerationSegmentsFilters;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationListNetworkMigrationCodeGenerationSegmentsRequestSchema: Schema<NetworkMigrationListNetworkMigrationCodeGenerationSegmentsRequest> =
  s.object<NetworkMigrationListNetworkMigrationCodeGenerationSegmentsRequest>(
    {
      networkMigrationExecutionId: s.string(),
      networkMigrationDefinitionId: s.string(),
      filters: s.optional(s.lazy(() => listNetworkMigrationCodeGenerationSegmentsFiltersSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
