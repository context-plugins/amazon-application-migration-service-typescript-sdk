import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListApplicationsRequestFilters = {
  /** Filter applications list by application ID. */
  applicationIDs?: string[];
  /** Filter applications list by archival status. */
  isArchived?: boolean;
  /** Filter applications list by wave ID. */
  waveIDs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsRequestFiltersSchema: Schema<ListApplicationsRequestFilters> =
  s.object<ListApplicationsRequestFilters>(
    {
      applicationIDs: s.optional(s.array(s.string())),
      isArchived: s.optional(s.boolean()),
      waveIDs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
