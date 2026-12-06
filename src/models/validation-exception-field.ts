import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationExceptionField = {
  /** Validate exception field name. */
  name?: string;
  /** Validate exception field message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionFieldSchema: Schema<ValidationExceptionField> =
  s.object<ValidationExceptionField>(
    {
      name: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
