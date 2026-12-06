import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTemplateActionRequest = {
  /** Launch configuration template ID of the post migration custom action to remove. */
  launchConfigurationTemplateId: string;
  /** Template post migration custom action ID to remove. */
  actionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTemplateActionRequestSchema: Schema<RemoveTemplateActionRequest> =
  s.object<RemoveTemplateActionRequest>(
    {
      launchConfigurationTemplateId: s.string(),
      actionId: s.string(),
      _keysMap: {
        launchConfigurationTemplateId: "launchConfigurationTemplateID",
        actionId: "actionID",
      },
    },
    { additionalProperties: s.json() },
  );
