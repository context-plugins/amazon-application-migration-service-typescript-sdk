import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  changeServerLifeCycleStateSourceServerLifecycleSchema,
  type ChangeServerLifeCycleStateSourceServerLifecycle,
} from "./change-server-life-cycle-state-source-server-lifecycle.js";

export type ChangeServerLifeCycleStateRequest = {
  /** The request to change the source server migration lifecycle state by source server ID. */
  sourceServerId: string;
  lifeCycle: ChangeServerLifeCycleStateSourceServerLifecycle;
  /** The request to change the source server migration account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeServerLifeCycleStateRequestSchema: Schema<ChangeServerLifeCycleStateRequest> =
  s.object<ChangeServerLifeCycleStateRequest>(
    {
      sourceServerId: s.string(),
      lifeCycle: changeServerLifeCycleStateSourceServerLifecycleSchema,
      accountId: s.optional(s.string()),
      _keysMap: {
        sourceServerId: "sourceServerID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
