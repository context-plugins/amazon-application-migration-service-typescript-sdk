import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifeCycleLastTestFinalized = {
  /** Lifecycle Test finalized API call date and time. */
  apiCallDateTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifeCycleLastTestFinalizedSchema: Schema<LifeCycleLastTestFinalized> =
  s.object<LifeCycleLastTestFinalized>(
    {
      apiCallDateTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
