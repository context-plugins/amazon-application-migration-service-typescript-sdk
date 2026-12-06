import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorDetails = {
  /** Error details message. */
  message?: string;
  /** Error details code. */
  code?: string;
  /** Error details resourceId. */
  resourceId?: string;
  /** Error details resourceType. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorDetailsSchema: Schema<ErrorDetails> = s.object<ErrorDetails>(
  {
    message: s.optional(s.string()),
    code: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
