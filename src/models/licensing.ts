import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Licensing = {
  /** Configure BYOL OS licensing. */
  osByol?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licensingSchema: Schema<Licensing> = s.object<Licensing>(
  {
    osByol: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
