import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChangeServerLifeCycleStateSourceServerLifecycle = {
  /** The request to change the source server migration lifecycle state. */
  state: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeServerLifeCycleStateSourceServerLifecycleSchema: Schema<ChangeServerLifeCycleStateSourceServerLifecycle> =
  s.object<ChangeServerLifeCycleStateSourceServerLifecycle>(
    {
      state: s.string(),
    },
    { additionalProperties: s.json() },
  );
