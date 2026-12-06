import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeJobsRequestFiltersSchema,
  type DescribeJobsRequestFilters,
} from "./describe-jobs-request-filters.js";

export type DescribeJobsRequest = {
  filters?: DescribeJobsRequestFilters;
  /** Request to describe job log items by max results. */
  maxResults?: number;
  /** Request to describe job log items by next token. */
  nextToken?: string;
  /** Request to describe job log items by Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobsRequestSchema: Schema<DescribeJobsRequest> = s.object<DescribeJobsRequest>(
  {
    filters: s.optional(s.lazy(() => describeJobsRequestFiltersSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    accountId: s.optional(s.string()),
    _keysMap: {
      accountId: "accountID",
    },
  },
  { additionalProperties: s.json() },
);
