import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSchema, type Job } from "./job.js";

export type DescribeJobsResponse = {
  /** Request to describe Job log items. */
  items?: Job[];
  /** Request to describe Job response by next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobsResponseSchema: Schema<DescribeJobsResponse> = s.object<DescribeJobsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => jobSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
