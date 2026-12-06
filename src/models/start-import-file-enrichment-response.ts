import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartImportFileEnrichmentResponse = {
  /** The unique identifier of the import file enrichment job that was started. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startImportFileEnrichmentResponseSchema: Schema<StartImportFileEnrichmentResponse> =
  s.object<StartImportFileEnrichmentResponse>(
    {
      jobId: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
      },
    },
    { additionalProperties: s.json() },
  );
