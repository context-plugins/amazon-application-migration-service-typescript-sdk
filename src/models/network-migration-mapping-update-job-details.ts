import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationMappingUpdateJobDetails = {
  /** The unique identifier of the mapping update job. */
  jobId?: string;
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId?: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId?: string;
  /** The timestamp when the job was created. */
  createdAt?: string;
  /** The timestamp when the job completed or failed. */
  endedAt?: string;
  /** The current status of the mapping update job. */
  status?: string;
  /** Detailed status information about the job. */
  statusDetails?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationMappingUpdateJobDetailsSchema: Schema<NetworkMigrationMappingUpdateJobDetails> =
  s.object<NetworkMigrationMappingUpdateJobDetails>(
    {
      jobId: s.optional(s.string()),
      networkMigrationExecutionId: s.optional(s.string()),
      networkMigrationDefinitionId: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      endedAt: s.optional(s.string()),
      status: s.optional(s.string()),
      statusDetails: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
