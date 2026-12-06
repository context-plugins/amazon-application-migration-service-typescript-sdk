import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ssmExternalParameterSchema, type SsmExternalParameter } from "./ssm-external-parameter.js";

export type PutTemplateActionRequest = {
  /** Launch configuration template ID. */
  launchConfigurationTemplateId: string;
  /** Template post migration custom action name. */
  actionName: string;
  /** Template post migration custom action document identifier. */
  documentIdentifier: string;
  /** Template post migration custom action order. */
  order: number;
  /** Template post migration custom action ID. */
  actionId: string;
  /** Template post migration custom action document version. */
  documentVersion?: string;
  /** Template post migration custom action active status. */
  active?: boolean;
  /** Template post migration custom action timeout in seconds. */
  timeoutSeconds?: number;
  /** Template post migration custom action must succeed for cutover. */
  mustSucceedForCutover?: boolean;
  /** Template post migration custom action parameters. */
  parameters?: Record<string, unknown>;
  /** Operating system eligible for this template post migration custom action. */
  operatingSystem?: string;
  /** Template post migration custom action external parameters. */
  externalParameters?: Record<string, SsmExternalParameter>;
  /** Template post migration custom action description. */
  description?: string;
  /** Template post migration custom action category. */
  category?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putTemplateActionRequestSchema: Schema<PutTemplateActionRequest> =
  s.object<PutTemplateActionRequest>(
    {
      launchConfigurationTemplateId: s.string(),
      actionName: s.string(),
      documentIdentifier: s.string(),
      order: s.int(),
      actionId: s.string(),
      documentVersion: s.optional(s.string()),
      active: s.optional(s.boolean()),
      timeoutSeconds: s.optional(s.int()),
      mustSucceedForCutover: s.optional(s.boolean()),
      parameters: s.optional(s.record(s.string(), s.unknown())),
      operatingSystem: s.optional(s.string()),
      externalParameters: s.optional(
        s.record(
          s.string(),
          s.lazy(() => ssmExternalParameterSchema),
        ),
      ),
      description: s.optional(s.string()),
      category: s.optional(s.string()),
      _keysMap: {
        launchConfigurationTemplateId: "launchConfigurationTemplateID",
        actionId: "actionID",
      },
    },
    { additionalProperties: s.json() },
  );
