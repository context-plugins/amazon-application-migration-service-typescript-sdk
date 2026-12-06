import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataReplicationInitiationStepSchema,
  type DataReplicationInitiationStep,
} from "./data-replication-initiation-step.js";

export type DataReplicationInitiation = {
  /** Request to query data initiation start date and time. */
  startDateTime?: string;
  /** Request to query next data initiation date and time. */
  nextAttemptDateTime?: string;
  /** Request to query data initiation steps. */
  steps?: DataReplicationInitiationStep[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataReplicationInitiationSchema: Schema<DataReplicationInitiation> =
  s.object<DataReplicationInitiation>(
    {
      startDateTime: s.optional(s.string()),
      nextAttemptDateTime: s.optional(s.string()),
      steps: s.optional(s.array(s.lazy(() => dataReplicationInitiationStepSchema))),
    },
    { additionalProperties: s.json() },
  );
