import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3BucketSource = {
  /** S3 bucket source s3 bucket. */
  s3Bucket: string;
  /** S3 bucket source s3 key. */
  s3Key: string;
  /** S3 bucket source s3 bucket owner. */
  s3BucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BucketSourceSchema: Schema<S3BucketSource> = s.object<S3BucketSource>(
  {
    s3Bucket: s.string(),
    s3Key: s.string(),
    s3BucketOwner: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
