import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UninitializedAccountExceptionError = {
  message?: string;
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uninitializedAccountExceptionErrorSchema: Schema<UninitializedAccountExceptionError> =
  s.object<UninitializedAccountExceptionError>(
    {
      message: s.optional(s.string()),
      code: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
