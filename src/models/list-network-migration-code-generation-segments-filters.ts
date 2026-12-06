import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListNetworkMigrationCodeGenerationSegmentsFilters = {
  /** A list of segment IDs to filter by. */
  segmentIDs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationCodeGenerationSegmentsFiltersSchema: Schema<ListNetworkMigrationCodeGenerationSegmentsFilters> =
  s.object<ListNetworkMigrationCodeGenerationSegmentsFilters>(
    {
      segmentIDs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
