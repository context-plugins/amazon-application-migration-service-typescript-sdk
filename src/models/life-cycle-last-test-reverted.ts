import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifeCycleLastTestReverted = {
  /** Lifecycle last Test reverted API call date and time. */
  apiCallDateTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifeCycleLastTestRevertedSchema: Schema<LifeCycleLastTestReverted> =
  s.object<LifeCycleLastTestReverted>(
    {
      apiCallDateTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
