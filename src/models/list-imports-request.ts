import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listImportsRequestFiltersSchema,
  type ListImportsRequestFilters,
} from "./list-imports-request-filters.js";

export type ListImportsRequest = {
  filters?: ListImportsRequestFilters;
  /** List imports request max results. */
  maxResults?: number;
  /** List imports request next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportsRequestSchema: Schema<ListImportsRequest> = s.object<ListImportsRequest>(
  {
    filters: s.optional(s.lazy(() => listImportsRequestFiltersSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
