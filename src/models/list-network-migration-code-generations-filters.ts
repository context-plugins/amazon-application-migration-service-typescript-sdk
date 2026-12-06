import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListNetworkMigrationCodeGenerationsFilters = {
  /** A list of job IDs to filter by. */
  jobIDs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationCodeGenerationsFiltersSchema: Schema<ListNetworkMigrationCodeGenerationsFilters> =
  s.object<ListNetworkMigrationCodeGenerationsFilters>(
    {
      jobIDs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
