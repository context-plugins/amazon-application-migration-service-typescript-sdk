import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceS3Configuration = {
  /** The name of the S3 bucket containing source data. */
  s3Bucket: string;
  /** The AWS account ID of the S3 bucket owner. */
  s3BucketOwner: string;
  /** The S3 key (path) for the source data. */
  s3Key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceS3ConfigurationSchema: Schema<SourceS3Configuration> = s.object<SourceS3Configuration>(
  {
    s3Bucket: s.string(),
    s3BucketOwner: s.string(),
    s3Key: s.string(),
  },
  { additionalProperties: s.json() },
);
