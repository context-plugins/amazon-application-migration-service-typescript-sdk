import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeJobLogItemsRequest = {
  /** Request to describe Job log job ID. */
  jobId: string;
  /** Request to describe Job log item maximum results. */
  maxResults?: number;
  /** Request to describe Job log next token. */
  nextToken?: string;
  /** Request to describe Job log Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobLogItemsRequestSchema: Schema<DescribeJobLogItemsRequest> =
  s.object<DescribeJobLogItemsRequest>(
    {
      jobId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      accountId: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
