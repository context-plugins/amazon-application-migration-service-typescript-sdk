import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceServerActionsRequestFiltersSchema,
  type SourceServerActionsRequestFilters,
} from "./source-server-actions-request-filters.js";

export type ListSourceServerActionsRequest = {
  /** Source server ID. */
  sourceServerId: string;
  filters?: SourceServerActionsRequestFilters;
  /** Maximum amount of items to return when listing source server post migration custom actions. */
  maxResults?: number;
  /** Next token to use when listing source server post migration custom actions. */
  nextToken?: string;
  /** Account ID to return when listing source server post migration custom actions. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourceServerActionsRequestSchema: Schema<ListSourceServerActionsRequest> =
  s.object<ListSourceServerActionsRequest>(
    {
      sourceServerId: s.string(),
      filters: s.optional(s.lazy(() => sourceServerActionsRequestFiltersSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      accountId: s.optional(s.string()),
      _keysMap: {
        sourceServerId: "sourceServerID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
