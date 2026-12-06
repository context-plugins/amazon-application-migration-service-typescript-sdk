import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnrichmentSourceS3Configuration = {
  /** The name of the S3 bucket containing the source import file. */
  s3Bucket: string;
  /** The AWS account ID of the S3 bucket owner. */
  s3BucketOwner: string;
  /** The S3 key (path) for the source import file. */
  s3Key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrichmentSourceS3ConfigurationSchema: Schema<EnrichmentSourceS3Configuration> =
  s.object<EnrichmentSourceS3Configuration>(
    {
      s3Bucket: s.string(),
      s3BucketOwner: s.string(),
      s3Key: s.string(),
    },
    { additionalProperties: s.json() },
  );
