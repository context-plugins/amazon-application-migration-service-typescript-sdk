import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifeCycleLastCutoverInitiated = {
  apiCallDateTime?: string;
  /** Lifecycle last Cutover initiated by Job ID. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifeCycleLastCutoverInitiatedSchema: Schema<LifeCycleLastCutoverInitiated> =
  s.object<LifeCycleLastCutoverInitiated>(
    {
      apiCallDateTime: s.optional(s.string()),
      jobId: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
      },
    },
    { additionalProperties: s.json() },
  );
