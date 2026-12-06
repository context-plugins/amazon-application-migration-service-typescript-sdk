import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeGenerationOutputFormatStatusDetailsSchema,
  type CodeGenerationOutputFormatStatusDetails,
} from "./code-generation-output-format-status-details.js";

export type NetworkMigrationCodeGenerationJobDetails = {
  /** The unique identifier of the code generation job. */
  jobId?: string;
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId?: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId?: string;
  /** The timestamp when the job was created. */
  createdAt?: string;
  /** The timestamp when the job completed or failed. */
  endedAt?: string;
  /** The current status of the code generation job. */
  status?: string;
  /** Detailed status information about the job. */
  statusDetails?: string;
  /** A map of output format types to their status details. */
  codeGenerationOutputFormatStatusDetailsMap?: Record<string, CodeGenerationOutputFormatStatusDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationCodeGenerationJobDetailsSchema: Schema<NetworkMigrationCodeGenerationJobDetails> =
  s.object<NetworkMigrationCodeGenerationJobDetails>(
    {
      jobId: s.optional(s.string()),
      networkMigrationExecutionId: s.optional(s.string()),
      networkMigrationDefinitionId: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      endedAt: s.optional(s.string()),
      status: s.optional(s.string()),
      statusDetails: s.optional(s.string()),
      codeGenerationOutputFormatStatusDetailsMap: s.optional(
        s.record(
          s.string(),
          s.lazy(() => codeGenerationOutputFormatStatusDetailsSchema),
        ),
      ),
      _keysMap: {
        jobId: "jobID",
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
