import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetS3ConfigurationUpdate = {
  /** The updated name of the S3 bucket. */
  s3Bucket?: string;
  /** The updated AWS account ID of the S3 bucket owner. */
  s3BucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetS3ConfigurationUpdateSchema: Schema<TargetS3ConfigurationUpdate> =
  s.object<TargetS3ConfigurationUpdate>(
    {
      s3Bucket: s.optional(s.string()),
      s3BucketOwner: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
