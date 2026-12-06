import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listNetworkMigrationCodeGenerationsFiltersSchema,
  type ListNetworkMigrationCodeGenerationsFilters,
} from "./list-network-migration-code-generations-filters.js";

export type NetworkMigrationListNetworkMigrationCodeGenerationsRequest = {
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId: string;
  filters?: ListNetworkMigrationCodeGenerationsFilters;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationListNetworkMigrationCodeGenerationsRequestSchema: Schema<NetworkMigrationListNetworkMigrationCodeGenerationsRequest> =
  s.object<NetworkMigrationListNetworkMigrationCodeGenerationsRequest>(
    {
      networkMigrationExecutionId: s.string(),
      networkMigrationDefinitionId: s.string(),
      filters: s.optional(s.lazy(() => listNetworkMigrationCodeGenerationsFiltersSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
