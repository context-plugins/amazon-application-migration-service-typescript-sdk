import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Checksum = {
  /** The encryption algorithm used to generate the checksum. */
  encryptionAlgorithm?: string;
  /** The hash value of the checksum. */
  hash?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checksumSchema: Schema<Checksum> = s.object<Checksum>(
  {
    encryptionAlgorithm: s.optional(s.string()),
    hash: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
