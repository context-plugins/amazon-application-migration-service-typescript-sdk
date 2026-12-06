import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Cpu = {
  /** The number of CPU cores on the source server. */
  cores?: number;
  /** The source server's CPU model name. */
  modelName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cpuSchema: Schema<Cpu> = s.object<Cpu>(
  {
    cores: s.optional(s.int()),
    modelName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
