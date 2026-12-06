import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListWavesRequestFilters = {
  /** Filter waves list by wave ID. */
  waveIDs?: string[];
  /** Filter waves list by archival status. */
  isArchived?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWavesRequestFiltersSchema: Schema<ListWavesRequestFilters> =
  s.object<ListWavesRequestFilters>(
    {
      waveIDs: s.optional(s.array(s.string())),
      isArchived: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
