import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartNetworkMigrationCodeGenerationResponse = {
  /** The unique identifier of the code generation job that was started. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNetworkMigrationCodeGenerationResponseSchema: Schema<StartNetworkMigrationCodeGenerationResponse> =
  s.object<StartNetworkMigrationCodeGenerationResponse>(
    {
      jobId: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
      },
    },
    { additionalProperties: s.json() },
  );
