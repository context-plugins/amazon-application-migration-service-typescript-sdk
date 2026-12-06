import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CidrMapping = {
  /** The original CIDR range in the source network. */
  originalCidr: string;
  /** The updated CIDR range to use in the target network. */
  updatedCidr: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cidrMappingSchema: Schema<CidrMapping> = s.object<CidrMapping>(
  {
    originalCidr: s.string(),
    updatedCidr: s.string(),
  },
  { additionalProperties: s.json() },
);
