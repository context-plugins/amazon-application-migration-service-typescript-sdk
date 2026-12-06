import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licensingSchema, type Licensing } from "./licensing.js";
import { postLaunchActionsSchema, type PostLaunchActions } from "./post-launch-actions.js";

export type UpdateLaunchConfigurationRequest = {
  /** Update Launch configuration by Source Server ID request. */
  sourceServerId: string;
  /** Update Launch configuration name request. */
  name?: string;
  /** Update Launch configuration launch disposition request. */
  launchDisposition?: string;
  /** Update Launch configuration Target instance right sizing request. */
  targetInstanceTypeRightSizingMethod?: string;
  /** Update Launch configuration copy Private IP request. */
  copyPrivateIp?: boolean;
  /** Update Launch configuration copy Tags request. */
  copyTags?: boolean;
  licensing?: Licensing;
  /** Update Launch configuration boot mode request. */
  bootMode?: string;
  postLaunchActions?: PostLaunchActions;
  /** Enable map auto tagging. */
  enableMapAutoTagging?: boolean;
  /** Launch configuration map auto tagging MPE ID. */
  mapAutoTaggingMpeId?: string;
  /** Update Launch configuration Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLaunchConfigurationRequestSchema: Schema<UpdateLaunchConfigurationRequest> =
  s.object<UpdateLaunchConfigurationRequest>(
    {
      sourceServerId: s.string(),
      name: s.optional(s.string()),
      launchDisposition: s.optional(s.string()),
      targetInstanceTypeRightSizingMethod: s.optional(s.string()),
      copyPrivateIp: s.optional(s.boolean()),
      copyTags: s.optional(s.boolean()),
      licensing: s.optional(s.lazy(() => licensingSchema)),
      bootMode: s.optional(s.string()),
      postLaunchActions: s.optional(s.lazy(() => postLaunchActionsSchema)),
      enableMapAutoTagging: s.optional(s.boolean()),
      mapAutoTaggingMpeId: s.optional(s.string()),
      accountId: s.optional(s.string()),
      _keysMap: {
        sourceServerId: "sourceServerID",
        mapAutoTaggingMpeId: "mapAutoTaggingMpeID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
