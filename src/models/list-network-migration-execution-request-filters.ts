import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListNetworkMigrationExecutionRequestFilters = {
  /** A list of execution IDs to filter by. */
  networkMigrationExecutionIDs?: string[];
  /** A list of execution statuses to filter by. */
  networkMigrationExecutionStatuses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationExecutionRequestFiltersSchema: Schema<ListNetworkMigrationExecutionRequestFilters> =
  s.object<ListNetworkMigrationExecutionRequestFilters>(
    {
      networkMigrationExecutionIDs: s.optional(s.array(s.string())),
      networkMigrationExecutionStatuses: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
