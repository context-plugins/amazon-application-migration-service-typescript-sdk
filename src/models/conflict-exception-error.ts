import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";

export type ConflictExceptionError = {
  message?: string;
  code?: string;
  /** A conflict occurred when prompting for the Resource ID. */
  resourceId?: string;
  /** A conflict occurred when prompting for resource type. */
  resourceType?: string;
  /** Conflict Exception specific errors. */
  errors?: ErrorDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionErrorSchema: Schema<ConflictExceptionError> = s.object<ConflictExceptionError>(
  {
    message: s.optional(s.string()),
    code: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    errors: s.optional(s.array(s.lazy(() => errorDetailsSchema))),
  },
  { additionalProperties: s.json() },
);
