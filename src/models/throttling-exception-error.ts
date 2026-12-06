import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThrottlingExceptionError = {
  message: string;
  /** Reached throttling quota exception service code. */
  serviceCode?: string;
  /** Reached throttling quota exception. */
  quotaCode?: string;
  /** Reached throttling quota exception will retry after x seconds. */
  retryAfterSeconds?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttlingExceptionErrorSchema: Schema<ThrottlingExceptionError> =
  s.object<ThrottlingExceptionError>(
    {
      message: s.string(),
      serviceCode: s.optional(s.string()),
      quotaCode: s.optional(s.string()),
      retryAfterSeconds: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
