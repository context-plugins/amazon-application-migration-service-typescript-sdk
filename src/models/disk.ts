import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Disk = {
  /** The disk or device name. */
  deviceName?: string;
  /** The amount of storage on the disk in bytes. */
  bytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskSchema: Schema<Disk> = s.object<Disk>(
  {
    deviceName: s.optional(s.string()),
    bytes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
