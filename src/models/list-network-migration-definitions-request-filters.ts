import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListNetworkMigrationDefinitionsRequestFilters = {
  /** A list of definition IDs to filter by. */
  networkMigrationDefinitionIDs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationDefinitionsRequestFiltersSchema: Schema<ListNetworkMigrationDefinitionsRequestFilters> =
  s.object<ListNetworkMigrationDefinitionsRequestFilters>(
    {
      networkMigrationDefinitionIDs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
