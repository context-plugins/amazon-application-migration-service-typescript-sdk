import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifeCycleLastCutoverFinalized = {
  /** Lifecycle Cutover finalized date and time. */
  apiCallDateTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifeCycleLastCutoverFinalizedSchema: Schema<LifeCycleLastCutoverFinalized> =
  s.object<LifeCycleLastCutoverFinalized>(
    {
      apiCallDateTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
