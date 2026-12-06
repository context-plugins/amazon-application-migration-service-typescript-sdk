import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartNetworkMigrationAnalysisResponse = {
  /** The unique identifier of the analysis job that was started. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNetworkMigrationAnalysisResponseSchema: Schema<StartNetworkMigrationAnalysisResponse> =
  s.object<StartNetworkMigrationAnalysisResponse>(
    {
      jobId: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
      },
    },
    { additionalProperties: s.json() },
  );
