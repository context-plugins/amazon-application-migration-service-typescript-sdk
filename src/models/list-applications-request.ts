import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listApplicationsRequestFiltersSchema,
  type ListApplicationsRequestFilters,
} from "./list-applications-request-filters.js";

export type ListApplicationsRequest = {
  filters?: ListApplicationsRequestFilters;
  /** Maximum results to return when listing applications. */
  maxResults?: number;
  /** Request next token. */
  nextToken?: string;
  /** Applications list Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsRequestSchema: Schema<ListApplicationsRequest> =
  s.object<ListApplicationsRequest>(
    {
      filters: s.optional(s.lazy(() => listApplicationsRequestFiltersSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      accountId: s.optional(s.string()),
      _keysMap: {
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
