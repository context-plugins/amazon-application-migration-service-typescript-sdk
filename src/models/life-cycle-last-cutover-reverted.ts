import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifeCycleLastCutoverReverted = {
  /** Lifecycle last Cutover reverted API call date time. */
  apiCallDateTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifeCycleLastCutoverRevertedSchema: Schema<LifeCycleLastCutoverReverted> =
  s.object<LifeCycleLastCutoverReverted>(
    {
      apiCallDateTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
