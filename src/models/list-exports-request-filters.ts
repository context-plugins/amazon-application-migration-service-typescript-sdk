import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListExportsRequestFilters = {
  /** List exports request filters export ids. */
  exportIDs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExportsRequestFiltersSchema: Schema<ListExportsRequestFilters> =
  s.object<ListExportsRequestFilters>(
    {
      exportIDs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
