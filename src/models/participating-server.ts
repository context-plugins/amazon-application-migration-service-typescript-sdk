import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postLaunchActionsStatusSchema, type PostLaunchActionsStatus } from "./post-launch-actions-status.js";

export type ParticipatingServer = {
  /** Participating server Source Server ID. */
  sourceServerId: string;
  /** Participating server launch status. */
  launchStatus?: string;
  /** Participating server's launched ec2 instance ID. */
  launchedEc2InstanceId?: string;
  postLaunchActionsStatus?: PostLaunchActionsStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participatingServerSchema: Schema<ParticipatingServer> = s.object<ParticipatingServer>(
  {
    sourceServerId: s.string(),
    launchStatus: s.optional(s.string()),
    launchedEc2InstanceId: s.optional(s.string()),
    postLaunchActionsStatus: s.optional(s.lazy(() => postLaunchActionsStatusSchema)),
    _keysMap: {
      sourceServerId: "sourceServerID",
      launchedEc2InstanceId: "launchedEc2InstanceID",
    },
  },
  { additionalProperties: s.json() },
);
