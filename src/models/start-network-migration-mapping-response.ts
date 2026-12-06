import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartNetworkMigrationMappingResponse = {
  /** The unique identifier of the mapping job that was started. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNetworkMigrationMappingResponseSchema: Schema<StartNetworkMigrationMappingResponse> =
  s.object<StartNetworkMigrationMappingResponse>(
    {
      jobId: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
      },
    },
    { additionalProperties: s.json() },
  );
