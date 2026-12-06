import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ssmExternalParameterSchema, type SsmExternalParameter } from "./ssm-external-parameter.js";

export type SsmDocument = {
  /** User-friendly name for the AWS Systems Manager Document. */
  actionName: string;
  /** AWS Systems Manager Document name or full ARN. */
  ssmDocumentName: string;
  /** AWS Systems Manager Document timeout seconds. */
  timeoutSeconds?: number;
  /** If true, Cutover will not be enabled if the document has failed. */
  mustSucceedForCutover?: boolean;
  /** AWS Systems Manager Document parameters. */
  parameters?: Record<string, unknown>;
  /** AWS Systems Manager Document external parameters. */
  externalParameters?: Record<string, SsmExternalParameter>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmDocumentSchema: Schema<SsmDocument> = s.object<SsmDocument>(
  {
    actionName: s.string(),
    ssmDocumentName: s.string(),
    timeoutSeconds: s.optional(s.int()),
    mustSucceedForCutover: s.optional(s.boolean()),
    parameters: s.optional(s.record(s.string(), s.unknown())),
    externalParameters: s.optional(
      s.record(
        s.string(),
        s.lazy(() => ssmExternalParameterSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
