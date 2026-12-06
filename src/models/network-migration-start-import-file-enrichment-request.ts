import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enrichmentSourceS3ConfigurationSchema,
  type EnrichmentSourceS3Configuration,
} from "./enrichment-source-s3-configuration.js";
import {
  enrichmentTargetS3ConfigurationSchema,
  type EnrichmentTargetS3Configuration,
} from "./enrichment-target-s3-configuration.js";

export type NetworkMigrationStartImportFileEnrichmentRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  s3BucketSource: EnrichmentSourceS3Configuration;
  s3BucketTarget: EnrichmentTargetS3Configuration;
  /** The IP assignment strategy to use when enriching the import file. Can be STATIC or DYNAMIC. */
  ipAssignmentStrategy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationStartImportFileEnrichmentRequestSchema: Schema<NetworkMigrationStartImportFileEnrichmentRequest> =
  s.object<NetworkMigrationStartImportFileEnrichmentRequest>(
    {
      clientToken: s.optional(s.string()),
      s3BucketSource: enrichmentSourceS3ConfigurationSchema,
      s3BucketTarget: enrichmentTargetS3ConfigurationSchema,
      ipAssignmentStrategy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
