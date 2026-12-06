import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listNetworkMigrationExecutionRequestFiltersSchema,
  type ListNetworkMigrationExecutionRequestFilters,
} from "./list-network-migration-execution-request-filters.js";

export type NetworkMigrationListNetworkMigrationExecutionsRequest = {
  /** The unique identifier of the network migration definition to list executions for. */
  networkMigrationDefinitionId: string;
  filters?: ListNetworkMigrationExecutionRequestFilters;
  /** The token for the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationListNetworkMigrationExecutionsRequestSchema: Schema<NetworkMigrationListNetworkMigrationExecutionsRequest> =
  s.object<NetworkMigrationListNetworkMigrationExecutionsRequest>(
    {
      networkMigrationDefinitionId: s.string(),
      filters: s.optional(s.lazy(() => listNetworkMigrationExecutionRequestFiltersSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
