import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartNetworkMigrationMappingUpdateResponse = {
  /** The unique identifier of the mapping update job that was started. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNetworkMigrationMappingUpdateResponseSchema: Schema<StartNetworkMigrationMappingUpdateResponse> =
  s.object<StartNetworkMigrationMappingUpdateResponse>(
    {
      jobId: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
      },
    },
    { additionalProperties: s.json() },
  );
