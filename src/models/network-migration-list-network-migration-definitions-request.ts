import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listNetworkMigrationDefinitionsRequestFiltersSchema,
  type ListNetworkMigrationDefinitionsRequestFilters,
} from "./list-network-migration-definitions-request-filters.js";

export type NetworkMigrationListNetworkMigrationDefinitionsRequest = {
  filters?: ListNetworkMigrationDefinitionsRequestFilters;
  /** The token for the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationListNetworkMigrationDefinitionsRequestSchema: Schema<NetworkMigrationListNetworkMigrationDefinitionsRequest> =
  s.object<NetworkMigrationListNetworkMigrationDefinitionsRequest>(
    {
      filters: s.optional(s.lazy(() => listNetworkMigrationDefinitionsRequestFiltersSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
