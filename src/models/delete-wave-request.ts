import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteWaveRequest = {
  /** Wave ID. */
  waveId: string;
  /** Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteWaveRequestSchema: Schema<DeleteWaveRequest> = s.object<DeleteWaveRequest>(
  {
    waveId: s.string(),
    accountId: s.optional(s.string()),
    _keysMap: {
      waveId: "waveID",
      accountId: "accountID",
    },
  },
  { additionalProperties: s.json() },
);
