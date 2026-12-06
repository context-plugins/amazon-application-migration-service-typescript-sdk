import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importTaskSummarySchema, type ImportTaskSummary } from "./import-task-summary.js";
import { s3BucketSourceSchema, type S3BucketSource } from "./s3-bucket-source.js";

export type ImportTask = {
  /** Import task id. */
  importId?: string;
  /** ImportTask arn. */
  arn?: string;
  s3BucketSource?: S3BucketSource;
  /** Import task creation datetime. */
  creationDateTime?: string;
  /** Import task end datetime. */
  endDateTime?: string;
  /** Import task status. */
  status?: string;
  /** Import task progress percentage. */
  progressPercentage?: number;
  summary?: ImportTaskSummary;
  /** Import task tags. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importTaskSchema: Schema<ImportTask> = s.object<ImportTask>(
  {
    importId: s.optional(s.string()),
    arn: s.optional(s.string()),
    s3BucketSource: s.optional(s.lazy(() => s3BucketSourceSchema)),
    creationDateTime: s.optional(s.string()),
    endDateTime: s.optional(s.string()),
    status: s.optional(s.string()),
    progressPercentage: s.optional(s.float64()),
    summary: s.optional(s.lazy(() => importTaskSummarySchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      importId: "importID",
    },
  },
  { additionalProperties: s.json() },
);
