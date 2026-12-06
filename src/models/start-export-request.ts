import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartExportRequest = {
  /** Start export request s3 bucket. */
  s3Bucket: string;
  /** Start export request s3key. */
  s3Key: string;
  /** Start export request s3 bucket owner. */
  s3BucketOwner?: string;
  /** Start export request tags. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startExportRequestSchema: Schema<StartExportRequest> = s.object<StartExportRequest>(
  {
    s3Bucket: s.string(),
    s3Key: s.string(),
    s3BucketOwner: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
