import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listConnectorsRequestFiltersSchema,
  type ListConnectorsRequestFilters,
} from "./list-connectors-request-filters.js";

export type ListConnectorsRequest = {
  filters?: ListConnectorsRequestFilters;
  /** List Connectors Request max results. */
  maxResults?: number;
  /** List Connectors Request next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorsRequestSchema: Schema<ListConnectorsRequest> = s.object<ListConnectorsRequest>(
  {
    filters: s.optional(s.lazy(() => listConnectorsRequestFiltersSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
