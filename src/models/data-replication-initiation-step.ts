import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataReplicationInitiationStep = {
  /** Request to query data initiation step name. */
  name?: string;
  /** Request to query data initiation status. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataReplicationInitiationStepSchema: Schema<DataReplicationInitiationStep> =
  s.object<DataReplicationInitiationStep>(
    {
      name: s.optional(s.string()),
      status: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
