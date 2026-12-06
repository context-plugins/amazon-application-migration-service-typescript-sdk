import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetNetworkUpdate = {
  /** The updated network topology type. */
  topology?: string;
  /** The updated CIDR block for inbound traffic. */
  inboundCidr?: string;
  /** The updated CIDR block for outbound traffic. */
  outboundCidr?: string;
  /** The updated CIDR block for inspection traffic. */
  inspectionCidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetNetworkUpdateSchema: Schema<TargetNetworkUpdate> = s.object<TargetNetworkUpdate>(
  {
    topology: s.optional(s.string()),
    inboundCidr: s.optional(s.string()),
    outboundCidr: s.optional(s.string()),
    inspectionCidr: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
