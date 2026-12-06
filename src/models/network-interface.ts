import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkInterface = {
  /** Network interface Mac address. */
  macAddress?: string;
  /** Network interface IPs. */
  ips?: string[];
  /** Network interface primary IP. */
  isPrimary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceSchema: Schema<NetworkInterface> = s.object<NetworkInterface>(
  {
    macAddress: s.optional(s.string()),
    ips: s.optional(s.array(s.string())),
    isPrimary: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
