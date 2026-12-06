import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationExecution = {
  /** The unique identifier of the network migration definition used by this execution. */
  networkMigrationDefinitionId?: string;
  /** The unique identifier of the execution. */
  networkMigrationExecutionId?: string;
  /** The current status of the execution. */
  status?: string;
  /** The current stage of the execution in the migration workflow. */
  stage?: string;
  /** The current activity being performed in the execution. */
  activity?: string;
  /** The timestamp when the execution was created. */
  createdAt?: string;
  /** The timestamp when the execution was last updated. */
  updatedAt?: string;
  /** Tags assigned to the execution. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationExecutionSchema: Schema<NetworkMigrationExecution> =
  s.object<NetworkMigrationExecution>(
    {
      networkMigrationDefinitionId: s.optional(s.string()),
      networkMigrationExecutionId: s.optional(s.string()),
      status: s.optional(s.string()),
      stage: s.optional(s.string()),
      activity: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
        networkMigrationExecutionId: "networkMigrationExecutionID",
      },
    },
    { additionalProperties: s.json() },
  );
