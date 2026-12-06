import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchConfigurationTemplateSchema,
  type LaunchConfigurationTemplate,
} from "./launch-configuration-template.js";

export type DescribeLaunchConfigurationTemplatesResponse = {
  /** List of items returned by DescribeLaunchConfigurationTemplates. */
  items?: LaunchConfigurationTemplate[];
  /** Next pagination token returned from DescribeLaunchConfigurationTemplates. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLaunchConfigurationTemplatesResponseSchema: Schema<DescribeLaunchConfigurationTemplatesResponse> =
  s.object<DescribeLaunchConfigurationTemplatesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => launchConfigurationTemplateSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
