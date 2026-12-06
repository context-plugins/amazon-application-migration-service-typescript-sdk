import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeSourceServersRequestFiltersSchema,
  type DescribeSourceServersRequestFilters,
} from "./describe-source-servers-request-filters.js";

export type DescribeSourceServersRequest = {
  filters?: DescribeSourceServersRequestFilters;
  /** Request to filter Source Servers list by maximum results. */
  maxResults?: number;
  /** Request to filter Source Servers list by next token. */
  nextToken?: string;
  /** Request to filter Source Servers list by Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSourceServersRequestSchema: Schema<DescribeSourceServersRequest> =
  s.object<DescribeSourceServersRequest>(
    {
      filters: s.optional(s.lazy(() => describeSourceServersRequestFiltersSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      accountId: s.optional(s.string()),
      _keysMap: {
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
