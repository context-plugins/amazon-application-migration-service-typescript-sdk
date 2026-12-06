import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifeCycleLastTestInitiated = {
  /** Lifecycle last Test initiated API call date and time. */
  apiCallDateTime?: string;
  /** Lifecycle last Test initiated Job ID. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifeCycleLastTestInitiatedSchema: Schema<LifeCycleLastTestInitiated> =
  s.object<LifeCycleLastTestInitiated>(
    {
      apiCallDateTime: s.optional(s.string()),
      jobId: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
      },
    },
    { additionalProperties: s.json() },
  );
