import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cpuSchema, type Cpu } from "./cpu.js";
import { diskSchema, type Disk } from "./disk.js";
import { identificationHintsSchema, type IdentificationHints } from "./identification-hints.js";
import { networkInterfaceSchema, type NetworkInterface } from "./network-interface.js";
import { osSchema, type Os } from "./os.js";

export type SourceProperties = {
  /** Source server last update date and time. */
  lastUpdatedDateTime?: string;
  /** Source server recommended instance type. */
  recommendedInstanceType?: string;
  identificationHints?: IdentificationHints;
  /** Source server network interfaces. */
  networkInterfaces?: NetworkInterface[];
  /** Source Server disks. */
  disks?: Disk[];
  /** Source Server CPUs. */
  cpus?: Cpu[];
  /** Source server RAM in bytes. */
  ramBytes?: number;
  os?: Os;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourcePropertiesSchema: Schema<SourceProperties> = s.object<SourceProperties>(
  {
    lastUpdatedDateTime: s.optional(s.string()),
    recommendedInstanceType: s.optional(s.string()),
    identificationHints: s.optional(s.lazy(() => identificationHintsSchema)),
    networkInterfaces: s.optional(s.array(s.lazy(() => networkInterfaceSchema))),
    disks: s.optional(s.array(s.lazy(() => diskSchema))),
    cpus: s.optional(s.array(s.lazy(() => cpuSchema))),
    ramBytes: s.optional(s.int()),
    os: s.optional(s.lazy(() => osSchema)),
  },
  { additionalProperties: s.json() },
);
