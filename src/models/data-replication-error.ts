import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataReplicationError = {
  /** Error in data replication. */
  error?: string;
  /** Error in data replication. */
  rawError?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataReplicationErrorSchema: Schema<DataReplicationError> = s.object<DataReplicationError>(
  {
    error: s.optional(s.string()),
    rawError: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
