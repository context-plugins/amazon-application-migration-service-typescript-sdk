import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Configuration = {
  /** The name of the S3 bucket. */
  s3Bucket?: string;
  /** The AWS account ID of the S3 bucket owner. */
  s3BucketOwner?: string;
  /** The S3 key (path) for the object. */
  s3Key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ConfigurationSchema: Schema<S3Configuration> = s.object<S3Configuration>(
  {
    s3Bucket: s.optional(s.string()),
    s3BucketOwner: s.optional(s.string()),
    s3Key: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
