import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TemplateActionsRequestFilters = {
  /** Action IDs to filter template post migration custom actions by. */
  actionIDs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateActionsRequestFiltersSchema: Schema<TemplateActionsRequestFilters> =
  s.object<TemplateActionsRequestFilters>(
    {
      actionIDs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
