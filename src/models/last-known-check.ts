import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LastKnownCheck = {
  /** Last known check type. */
  type?: string;
  /** Last known check name. */
  name?: string;
  /** Last known check status. */
  status?: string;
  /** Last known check error. */
  error?: string;
  /** Last known check timestamp. */
  checkedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lastKnownCheckSchema: Schema<LastKnownCheck> = s.object<LastKnownCheck>(
  {
    type: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    error: s.optional(s.string()),
    checkedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
