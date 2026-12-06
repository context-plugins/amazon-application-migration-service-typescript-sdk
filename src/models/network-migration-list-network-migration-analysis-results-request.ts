import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listNetworkMigrationAnalysisResultsFiltersSchema,
  type ListNetworkMigrationAnalysisResultsFilters,
} from "./list-network-migration-analysis-results-filters.js";

export type NetworkMigrationListNetworkMigrationAnalysisResultsRequest = {
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId: string;
  filters?: ListNetworkMigrationAnalysisResultsFilters;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationListNetworkMigrationAnalysisResultsRequestSchema: Schema<NetworkMigrationListNetworkMigrationAnalysisResultsRequest> =
  s.object<NetworkMigrationListNetworkMigrationAnalysisResultsRequest>(
    {
      networkMigrationExecutionId: s.string(),
      networkMigrationDefinitionId: s.string(),
      filters: s.optional(s.lazy(() => listNetworkMigrationAnalysisResultsFiltersSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
