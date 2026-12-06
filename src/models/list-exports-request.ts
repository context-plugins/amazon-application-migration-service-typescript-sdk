import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listExportsRequestFiltersSchema,
  type ListExportsRequestFilters,
} from "./list-exports-request-filters.js";

export type ListExportsRequest = {
  filters?: ListExportsRequestFilters;
  /** List export request max results. */
  maxResults?: number;
  /** List export request next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExportsRequestSchema: Schema<ListExportsRequest> = s.object<ListExportsRequest>(
  {
    filters: s.optional(s.lazy(() => listExportsRequestFiltersSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
