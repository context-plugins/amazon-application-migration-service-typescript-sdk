import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifeCycleLastCutoverSchema, type LifeCycleLastCutover } from "./life-cycle-last-cutover.js";
import { lifeCycleLastTestSchema, type LifeCycleLastTest } from "./life-cycle-last-test.js";

export type LifeCycle = {
  /** Lifecycle added to service date and time. */
  addedToServiceDateTime?: string;
  /** Lifecycle replication initiation date and time. */
  firstByteDateTime?: string;
  /** Lifecycle elapsed time and duration. */
  elapsedReplicationDuration?: string;
  /** Lifecycle last seen date and time. */
  lastSeenByServiceDateTime?: string;
  lastTest?: LifeCycleLastTest;
  lastCutover?: LifeCycleLastCutover;
  /** Lifecycle state. */
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifeCycleSchema: Schema<LifeCycle> = s.object<LifeCycle>(
  {
    addedToServiceDateTime: s.optional(s.string()),
    firstByteDateTime: s.optional(s.string()),
    elapsedReplicationDuration: s.optional(s.string()),
    lastSeenByServiceDateTime: s.optional(s.string()),
    lastTest: s.optional(s.lazy(() => lifeCycleLastTestSchema)),
    lastCutover: s.optional(s.lazy(() => lifeCycleLastCutoverSchema)),
    state: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
