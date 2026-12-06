import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifeCycleLastTestFinalizedSchema,
  type LifeCycleLastTestFinalized,
} from "./life-cycle-last-test-finalized.js";
import {
  lifeCycleLastTestInitiatedSchema,
  type LifeCycleLastTestInitiated,
} from "./life-cycle-last-test-initiated.js";
import {
  lifeCycleLastTestRevertedSchema,
  type LifeCycleLastTestReverted,
} from "./life-cycle-last-test-reverted.js";

export type LifeCycleLastTest = {
  initiated?: LifeCycleLastTestInitiated;
  reverted?: LifeCycleLastTestReverted;
  finalized?: LifeCycleLastTestFinalized;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifeCycleLastTestSchema: Schema<LifeCycleLastTest> = s.object<LifeCycleLastTest>(
  {
    initiated: s.optional(s.lazy(() => lifeCycleLastTestInitiatedSchema)),
    reverted: s.optional(s.lazy(() => lifeCycleLastTestRevertedSchema)),
    finalized: s.optional(s.lazy(() => lifeCycleLastTestFinalizedSchema)),
  },
  { additionalProperties: s.json() },
);
