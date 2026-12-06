import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listWavesRequestFiltersSchema, type ListWavesRequestFilters } from "./list-waves-request-filters.js";

export type ListWavesRequest = {
  filters?: ListWavesRequestFilters;
  /** Maximum results to return when listing waves. */
  maxResults?: number;
  /** Request next token. */
  nextToken?: string;
  /** Request account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWavesRequestSchema: Schema<ListWavesRequest> = s.object<ListWavesRequest>(
  {
    filters: s.optional(s.lazy(() => listWavesRequestFiltersSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    accountId: s.optional(s.string()),
    _keysMap: {
      accountId: "accountID",
    },
  },
  { additionalProperties: s.json() },
);
