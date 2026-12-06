import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobLogSchema, type JobLog } from "./job-log.js";

export type DescribeJobLogItemsResponse = {
  /** Request to describe Job log response items. */
  items?: JobLog[];
  /** Request to describe Job log response next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobLogItemsResponseSchema: Schema<DescribeJobLogItemsResponse> =
  s.object<DescribeJobLogItemsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => jobLogSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
