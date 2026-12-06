import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { checksumSchema, type Checksum } from "./checksum.js";
import {
  enrichmentTargetS3ConfigurationSchema,
  type EnrichmentTargetS3Configuration,
} from "./enrichment-target-s3-configuration.js";

export type ImportFileEnrichment = {
  /** The unique identifier of the import file enrichment job. */
  jobId?: string;
  /** The timestamp when the enrichment job was created. */
  createdAt?: string;
  /** The timestamp when the enrichment job completed or failed. */
  endedAt?: string;
  /** The current status of the import file enrichment job. */
  status?: string;
  /** Detailed status information about the enrichment job. */
  statusDetails?: string;
  checksum?: Checksum;
  s3BucketTarget?: EnrichmentTargetS3Configuration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importFileEnrichmentSchema: Schema<ImportFileEnrichment> = s.object<ImportFileEnrichment>(
  {
    jobId: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    endedAt: s.optional(s.string()),
    status: s.optional(s.string()),
    statusDetails: s.optional(s.string()),
    checksum: s.optional(s.lazy(() => checksumSchema)),
    s3BucketTarget: s.optional(s.lazy(() => enrichmentTargetS3ConfigurationSchema)),
    _keysMap: {
      jobId: "jobID",
    },
  },
  { additionalProperties: s.json() },
);
