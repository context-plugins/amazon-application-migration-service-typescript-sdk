import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnrichmentTargetS3Configuration = {
  /** The name of the S3 bucket where the enriched import file will be stored. */
  s3Bucket: string;
  /** The AWS account ID of the target S3 bucket owner. */
  s3BucketOwner: string;
  /** The S3 key (path) where the enriched import file will be stored. */
  s3Key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrichmentTargetS3ConfigurationSchema: Schema<EnrichmentTargetS3Configuration> =
  s.object<EnrichmentTargetS3Configuration>(
    {
      s3Bucket: s.string(),
      s3BucketOwner: s.string(),
      s3Key: s.string(),
    },
    { additionalProperties: s.json() },
  );
