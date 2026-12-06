import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VcenterClient = {
  /** ID of vCenter client. */
  vcenterClientId?: string;
  /** Arn of vCenter client. */
  arn?: string;
  /** Hostname of vCenter client . */
  hostname?: string;
  /** Vcenter UUID of vCenter client. */
  vcenterUuid?: string;
  /** Datacenter name of vCenter client. */
  datacenterName?: string;
  /** Last seen time of vCenter client. */
  lastSeenDatetime?: string;
  /** Tags for Source Server of vCenter client. */
  sourceServerTags?: Record<string, string>;
  /** Tags for vCenter client. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vcenterClientSchema: Schema<VcenterClient> = s.object<VcenterClient>(
  {
    vcenterClientId: s.optional(s.string()),
    arn: s.optional(s.string()),
    hostname: s.optional(s.string()),
    vcenterUuid: s.optional(s.string()),
    datacenterName: s.optional(s.string()),
    lastSeenDatetime: s.optional(s.string()),
    sourceServerTags: s.optional(s.record(s.string(), s.string())),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      vcenterClientId: "vcenterClientID",
      vcenterUuid: "vcenterUUID",
    },
  },
  { additionalProperties: s.json() },
);
