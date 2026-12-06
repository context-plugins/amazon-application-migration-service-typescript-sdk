import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceServerActionsRequestFilters = {
  /** Action IDs to filter source server post migration custom actions by. */
  actionIDs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceServerActionsRequestFiltersSchema: Schema<SourceServerActionsRequestFilters> =
  s.object<SourceServerActionsRequestFilters>(
    {
      actionIDs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
