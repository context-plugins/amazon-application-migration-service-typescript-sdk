import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobPostLaunchActionsLaunchStatusSchema,
  type JobPostLaunchActionsLaunchStatus,
} from "./job-post-launch-actions-launch-status.js";

export type PostLaunchActionsStatus = {
  /** Time where the AWS Systems Manager was detected as running on the Test or Cutover instance. */
  ssmAgentDiscoveryDatetime?: string;
  /** List of Post Launch Action status. */
  postLaunchActionsLaunchStatusList?: JobPostLaunchActionsLaunchStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postLaunchActionsStatusSchema: Schema<PostLaunchActionsStatus> =
  s.object<PostLaunchActionsStatus>(
    {
      ssmAgentDiscoveryDatetime: s.optional(s.string()),
      postLaunchActionsLaunchStatusList: s.optional(
        s.array(s.lazy(() => jobPostLaunchActionsLaunchStatusSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
