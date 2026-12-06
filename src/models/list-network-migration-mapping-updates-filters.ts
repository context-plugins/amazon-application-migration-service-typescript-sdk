import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListNetworkMigrationMappingUpdatesFilters = {
  /** A list of job IDs to filter by. */
  jobIDs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationMappingUpdatesFiltersSchema: Schema<ListNetworkMigrationMappingUpdatesFilters> =
  s.object<ListNetworkMigrationMappingUpdatesFilters>(
    {
      jobIDs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
