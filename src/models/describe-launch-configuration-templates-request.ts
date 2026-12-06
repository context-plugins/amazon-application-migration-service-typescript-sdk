import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLaunchConfigurationTemplatesRequest = {
  /** Request to filter Launch Configuration Templates list by Launch Configuration Template ID. */
  launchConfigurationTemplateIDs?: string[];
  /** Maximum results to be returned in DescribeLaunchConfigurationTemplates. */
  maxResults?: number;
  /** Next pagination token returned from DescribeLaunchConfigurationTemplates. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLaunchConfigurationTemplatesRequestSchema: Schema<DescribeLaunchConfigurationTemplatesRequest> =
  s.object<DescribeLaunchConfigurationTemplatesRequest>(
    {
      launchConfigurationTemplateIDs: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
