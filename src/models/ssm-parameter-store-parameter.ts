import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SsmParameterStoreParameter = {
  /** AWS Systems Manager Parameter Store parameter type. */
  parameterType: string;
  /** AWS Systems Manager Parameter Store parameter name. */
  parameterName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmParameterStoreParameterSchema: Schema<SsmParameterStoreParameter> =
  s.object<SsmParameterStoreParameter>(
    {
      parameterType: s.string(),
      parameterName: s.string(),
    },
    { additionalProperties: s.json() },
  );
