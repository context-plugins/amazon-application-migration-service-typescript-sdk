import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licensingSchema, type Licensing } from "./licensing.js";
import { postLaunchActionsSchema, type PostLaunchActions } from "./post-launch-actions.js";

export type LaunchConfiguration = {
  /** Launch configuration Source Server ID. */
  sourceServerId?: string;
  /** Launch configuration name. */
  name?: string;
  /** Launch configuration EC2 Launch template ID. */
  ec2LaunchTemplateId?: string;
  /** Launch disposition for launch configuration. */
  launchDisposition?: string;
  /** Launch configuration Target instance type right sizing method. */
  targetInstanceTypeRightSizingMethod?: string;
  /** Copy Private IP during Launch Configuration. */
  copyPrivateIp?: boolean;
  /** Copy Tags during Launch Configuration. */
  copyTags?: boolean;
  licensing?: Licensing;
  /** Launch configuration boot mode. */
  bootMode?: string;
  postLaunchActions?: PostLaunchActions;
  /** Enable map auto tagging. */
  enableMapAutoTagging?: boolean;
  /** Map auto tagging MPE ID. */
  mapAutoTaggingMpeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchConfigurationSchema: Schema<LaunchConfiguration> = s.object<LaunchConfiguration>(
  {
    sourceServerId: s.optional(s.string()),
    name: s.optional(s.string()),
    ec2LaunchTemplateId: s.optional(s.string()),
    launchDisposition: s.optional(s.string()),
    targetInstanceTypeRightSizingMethod: s.optional(s.string()),
    copyPrivateIp: s.optional(s.boolean()),
    copyTags: s.optional(s.boolean()),
    licensing: s.optional(s.lazy(() => licensingSchema)),
    bootMode: s.optional(s.string()),
    postLaunchActions: s.optional(s.lazy(() => postLaunchActionsSchema)),
    enableMapAutoTagging: s.optional(s.boolean()),
    mapAutoTaggingMpeId: s.optional(s.string()),
    _keysMap: {
      sourceServerId: "sourceServerID",
      ec2LaunchTemplateId: "ec2LaunchTemplateID",
      mapAutoTaggingMpeId: "mapAutoTaggingMpeID",
    },
  },
  { additionalProperties: s.json() },
);
