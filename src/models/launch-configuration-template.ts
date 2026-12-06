import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchTemplateDiskConfSchema, type LaunchTemplateDiskConf } from "./launch-template-disk-conf.js";
import { licensingSchema, type Licensing } from "./licensing.js";
import { postLaunchActionsSchema, type PostLaunchActions } from "./post-launch-actions.js";

export type LaunchConfigurationTemplate = {
  /** ID of the Launch Configuration Template. */
  launchConfigurationTemplateId: string;
  /** ARN of the Launch Configuration Template. */
  arn?: string;
  postLaunchActions?: PostLaunchActions;
  /** Enable map auto tagging. */
  enableMapAutoTagging?: boolean;
  /** Launch configuration template map auto tagging MPE ID. */
  mapAutoTaggingMpeId?: string;
  /** Tags of the Launch Configuration Template. */
  tags?: Record<string, string>;
  /** EC2 launch template ID. */
  ec2LaunchTemplateId?: string;
  /** Launch disposition. */
  launchDisposition?: string;
  /** Target instance type right-sizing method. */
  targetInstanceTypeRightSizingMethod?: string;
  /** Copy private Ip. */
  copyPrivateIp?: boolean;
  /** Associate public Ip address. */
  associatePublicIpAddress?: boolean;
  /** Copy tags. */
  copyTags?: boolean;
  licensing?: Licensing;
  /** Launch configuration template boot mode. */
  bootMode?: string;
  /** Small volume maximum size. */
  smallVolumeMaxSize?: number;
  smallVolumeConf?: LaunchTemplateDiskConf;
  largeVolumeConf?: LaunchTemplateDiskConf;
  /** Enable parameters encryption. */
  enableParametersEncryption?: boolean;
  /** Parameters encryption key. */
  parametersEncryptionKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchConfigurationTemplateSchema: Schema<LaunchConfigurationTemplate> =
  s.object<LaunchConfigurationTemplate>(
    {
      launchConfigurationTemplateId: s.string(),
      arn: s.optional(s.string()),
      postLaunchActions: s.optional(s.lazy(() => postLaunchActionsSchema)),
      enableMapAutoTagging: s.optional(s.boolean()),
      mapAutoTaggingMpeId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      ec2LaunchTemplateId: s.optional(s.string()),
      launchDisposition: s.optional(s.string()),
      targetInstanceTypeRightSizingMethod: s.optional(s.string()),
      copyPrivateIp: s.optional(s.boolean()),
      associatePublicIpAddress: s.optional(s.boolean()),
      copyTags: s.optional(s.boolean()),
      licensing: s.optional(s.lazy(() => licensingSchema)),
      bootMode: s.optional(s.string()),
      smallVolumeMaxSize: s.optional(s.int()),
      smallVolumeConf: s.optional(s.lazy(() => launchTemplateDiskConfSchema)),
      largeVolumeConf: s.optional(s.lazy(() => launchTemplateDiskConfSchema)),
      enableParametersEncryption: s.optional(s.boolean()),
      parametersEncryptionKey: s.optional(s.string()),
      _keysMap: {
        launchConfigurationTemplateId: "launchConfigurationTemplateID",
        mapAutoTaggingMpeId: "mapAutoTaggingMpeID",
        ec2LaunchTemplateId: "ec2LaunchTemplateID",
      },
    },
    { additionalProperties: s.json() },
  );
