import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetNetwork = {
  /** The network topology type for the target environment. */
  topology: string;
  /** The CIDR block for inbound traffic in the target network. */
  inboundCidr?: string;
  /** The CIDR block for outbound traffic in the target network. */
  outboundCidr?: string;
  /** The CIDR block for inspection traffic in the target network. */
  inspectionCidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetNetworkSchema: Schema<TargetNetwork> = s.object<TargetNetwork>(
  {
    topology: s.string(),
    inboundCidr: s.optional(s.string()),
    outboundCidr: s.optional(s.string()),
    inspectionCidr: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
