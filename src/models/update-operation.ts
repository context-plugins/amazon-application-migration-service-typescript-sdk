import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateOperation = {
  /** The updated name for the construct. */
  name?: string;
  /** Whether to exclude this construct from the migration. */
  excluded?: boolean;
  /** The properties to update on the construct. */
  properties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateOperationSchema: Schema<UpdateOperation> = s.object<UpdateOperation>(
  {
    name: s.optional(s.string()),
    excluded: s.optional(s.boolean()),
    properties: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
