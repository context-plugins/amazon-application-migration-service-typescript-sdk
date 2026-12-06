import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentificationHints = {
  /** FQDN address identification hint. */
  fqdn?: string;
  /** Hostname identification hint. */
  hostname?: string;
  /** vmWare UUID identification hint. */
  vmWareUuid?: string;
  /** AWS Instance ID identification hint. */
  awsInstanceId?: string;
  /** vCenter VM path identification hint. */
  vmPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identificationHintsSchema: Schema<IdentificationHints> = s.object<IdentificationHints>(
  {
    fqdn: s.optional(s.string()),
    hostname: s.optional(s.string()),
    vmWareUuid: s.optional(s.string()),
    awsInstanceId: s.optional(s.string()),
    vmPath: s.optional(s.string()),
    _keysMap: {
      awsInstanceId: "awsInstanceID",
    },
  },
  { additionalProperties: s.json() },
);
