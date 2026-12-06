import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeJobsRequestFilters = {
  /** Request to describe Job log filters by job ID. */
  jobIDs?: string[];
  /** Request to describe Job log filters by date. */
  fromDate?: string;
  /** Request to describe job log items by last date. */
  toDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobsRequestFiltersSchema: Schema<DescribeJobsRequestFilters> =
  s.object<DescribeJobsRequestFilters>(
    {
      jobIDs: s.optional(s.array(s.string())),
      fromDate: s.optional(s.string()),
      toDate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
