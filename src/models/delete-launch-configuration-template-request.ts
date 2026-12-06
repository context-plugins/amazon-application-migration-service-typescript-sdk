import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLaunchConfigurationTemplateRequest = {
  /** ID of resource to be deleted. */
  launchConfigurationTemplateId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLaunchConfigurationTemplateRequestSchema: Schema<DeleteLaunchConfigurationTemplateRequest> =
  s.object<DeleteLaunchConfigurationTemplateRequest>(
    {
      launchConfigurationTemplateId: s.string(),
      _keysMap: {
        launchConfigurationTemplateId: "launchConfigurationTemplateID",
      },
    },
    { additionalProperties: s.json() },
  );
