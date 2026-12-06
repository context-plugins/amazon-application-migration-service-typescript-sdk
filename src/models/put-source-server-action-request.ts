import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ssmExternalParameterSchema, type SsmExternalParameter } from "./ssm-external-parameter.js";

export type PutSourceServerActionRequest = {
  /** Source server ID. */
  sourceServerId: string;
  /** Source server post migration custom action name. */
  actionName: string;
  /** Source server post migration custom action document identifier. */
  documentIdentifier: string;
  /** Source server post migration custom action order. */
  order: number;
  /** Source server post migration custom action ID. */
  actionId: string;
  /** Source server post migration custom action document version. */
  documentVersion?: string;
  /** Source server post migration custom action active status. */
  active?: boolean;
  /** Source server post migration custom action timeout in seconds. */
  timeoutSeconds?: number;
  /** Source server post migration custom action must succeed for cutover. */
  mustSucceedForCutover?: boolean;
  /** Source server post migration custom action parameters. */
  parameters?: Record<string, unknown>;
  /** Source server post migration custom action external parameters. */
  externalParameters?: Record<string, SsmExternalParameter>;
  /** Source server post migration custom action description. */
  description?: string;
  /** Source server post migration custom action category. */
  category?: string;
  /** Source server post migration custom account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putSourceServerActionRequestSchema: Schema<PutSourceServerActionRequest> =
  s.object<PutSourceServerActionRequest>(
    {
      sourceServerId: s.string(),
      actionName: s.string(),
      documentIdentifier: s.string(),
      order: s.int(),
      actionId: s.string(),
      documentVersion: s.optional(s.string()),
      active: s.optional(s.boolean()),
      timeoutSeconds: s.optional(s.int()),
      mustSucceedForCutover: s.optional(s.boolean()),
      parameters: s.optional(s.record(s.string(), s.unknown())),
      externalParameters: s.optional(
        s.record(
          s.string(),
          s.lazy(() => ssmExternalParameterSchema),
        ),
      ),
      description: s.optional(s.string()),
      category: s.optional(s.string()),
      accountId: s.optional(s.string()),
      _keysMap: {
        sourceServerId: "sourceServerID",
        actionId: "actionID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
