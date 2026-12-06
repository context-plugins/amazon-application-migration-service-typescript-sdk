import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportTaskSummarySchema, type ExportTaskSummary } from "./export-task-summary.js";

export type ExportTask = {
  /** Export task id. */
  exportId?: string;
  /** ExportTask arn. */
  arn?: string;
  /** Export task s3 bucket. */
  s3Bucket?: string;
  /** Export task s3 key. */
  s3Key?: string;
  /** Export task s3 bucket owner. */
  s3BucketOwner?: string;
  /** Export task creation datetime. */
  creationDateTime?: string;
  /** Export task end datetime. */
  endDateTime?: string;
  /** Export task status. */
  status?: string;
  /** Export task progress percentage. */
  progressPercentage?: number;
  summary?: ExportTaskSummary;
  /** Export task tags. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTaskSchema: Schema<ExportTask> = s.object<ExportTask>(
  {
    exportId: s.optional(s.string()),
    arn: s.optional(s.string()),
    s3Bucket: s.optional(s.string()),
    s3Key: s.optional(s.string()),
    s3BucketOwner: s.optional(s.string()),
    creationDateTime: s.optional(s.string()),
    endDateTime: s.optional(s.string()),
    status: s.optional(s.string()),
    progressPercentage: s.optional(s.float64()),
    summary: s.optional(s.lazy(() => exportTaskSummarySchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      exportId: "exportID",
    },
  },
  { additionalProperties: s.json() },
);
