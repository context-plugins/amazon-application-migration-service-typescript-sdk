import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifeCycleLastCutoverFinalizedSchema,
  type LifeCycleLastCutoverFinalized,
} from "./life-cycle-last-cutover-finalized.js";
import {
  lifeCycleLastCutoverInitiatedSchema,
  type LifeCycleLastCutoverInitiated,
} from "./life-cycle-last-cutover-initiated.js";
import {
  lifeCycleLastCutoverRevertedSchema,
  type LifeCycleLastCutoverReverted,
} from "./life-cycle-last-cutover-reverted.js";

export type LifeCycleLastCutover = {
  initiated?: LifeCycleLastCutoverInitiated;
  reverted?: LifeCycleLastCutoverReverted;
  finalized?: LifeCycleLastCutoverFinalized;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifeCycleLastCutoverSchema: Schema<LifeCycleLastCutover> = s.object<LifeCycleLastCutover>(
  {
    initiated: s.optional(s.lazy(() => lifeCycleLastCutoverInitiatedSchema)),
    reverted: s.optional(s.lazy(() => lifeCycleLastCutoverRevertedSchema)),
    finalized: s.optional(s.lazy(() => lifeCycleLastCutoverFinalizedSchema)),
  },
  { additionalProperties: s.json() },
);
