import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetS3Configuration = {
  /** The name of the S3 bucket for target artifacts. */
  s3Bucket: string;
  /** The AWS account ID of the S3 bucket owner. */
  s3BucketOwner: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetS3ConfigurationSchema: Schema<TargetS3Configuration> = s.object<TargetS3Configuration>(
  {
    s3Bucket: s.string(),
    s3BucketOwner: s.string(),
  },
  { additionalProperties: s.json() },
);
