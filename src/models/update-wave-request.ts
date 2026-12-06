import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateWaveRequest = {
  /** Wave ID. */
  waveId: string;
  /** Wave name. */
  name?: string;
  /** Wave description. */
  description?: string;
  /** Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWaveRequestSchema: Schema<UpdateWaveRequest> = s.object<UpdateWaveRequest>(
  {
    waveId: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    accountId: s.optional(s.string()),
    _keysMap: {
      waveId: "waveID",
      accountId: "accountID",
    },
  },
  { additionalProperties: s.json() },
);
