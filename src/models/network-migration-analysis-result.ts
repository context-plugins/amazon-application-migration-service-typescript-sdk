import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationAnalysisResultSourceSchema,
  type NetworkMigrationAnalysisResultSource,
} from "./network-migration-analysis-result-source.js";
import {
  networkMigrationAnalysisResultTargetSchema,
  type NetworkMigrationAnalysisResultTarget,
} from "./network-migration-analysis-result-target.js";

export type NetworkMigrationAnalysisResult = {
  /** The unique identifier of the analysis job that generated this result. */
  jobId?: string;
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId?: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId?: string;
  /** The type of analyzer that generated this result. */
  analyzerType?: string;
  source?: NetworkMigrationAnalysisResultSource;
  target?: NetworkMigrationAnalysisResultTarget;
  /** The status of the analysis result. */
  status?: string;
  /** The detailed analysis findings and recommendations. */
  analysisResult?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationAnalysisResultSchema: Schema<NetworkMigrationAnalysisResult> =
  s.object<NetworkMigrationAnalysisResult>(
    {
      jobId: s.optional(s.string()),
      networkMigrationExecutionId: s.optional(s.string()),
      networkMigrationDefinitionId: s.optional(s.string()),
      analyzerType: s.optional(s.string()),
      source: s.optional(s.lazy(() => networkMigrationAnalysisResultSourceSchema)),
      target: s.optional(s.lazy(() => networkMigrationAnalysisResultTargetSchema)),
      status: s.optional(s.string()),
      analysisResult: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
