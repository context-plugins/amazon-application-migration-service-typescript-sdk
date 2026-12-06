import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListNetworkMigrationMapperSegmentConstructsFilters = {
  /** A list of construct IDs to filter by. */
  constructIDs?: string[];
  /** A list of construct types to filter by. */
  constructTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationMapperSegmentConstructsFiltersSchema: Schema<ListNetworkMigrationMapperSegmentConstructsFilters> =
  s.object<ListNetworkMigrationMapperSegmentConstructsFilters>(
    {
      constructIDs: s.optional(s.array(s.string())),
      constructTypes: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
