import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  templateActionsRequestFiltersSchema,
  type TemplateActionsRequestFilters,
} from "./template-actions-request-filters.js";

export type ListTemplateActionsRequest = {
  /** Launch configuration template ID. */
  launchConfigurationTemplateId: string;
  filters?: TemplateActionsRequestFilters;
  /** Maximum amount of items to return when listing template post migration custom actions. */
  maxResults?: number;
  /** Next token to use when listing template post migration custom actions. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTemplateActionsRequestSchema: Schema<ListTemplateActionsRequest> =
  s.object<ListTemplateActionsRequest>(
    {
      launchConfigurationTemplateId: s.string(),
      filters: s.optional(s.lazy(() => templateActionsRequestFiltersSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        launchConfigurationTemplateId: "launchConfigurationTemplateID",
      },
    },
    { additionalProperties: s.json() },
  );
