import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWaveRequest = {
  /** Wave name. */
  name: string;
  /** Wave description. */
  description?: string;
  /** Wave tags. */
  tags?: Record<string, string>;
  /** Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWaveRequestSchema: Schema<CreateWaveRequest> = s.object<CreateWaveRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    accountId: s.optional(s.string()),
    _keysMap: {
      accountId: "accountID",
    },
  },
  { additionalProperties: s.json() },
);
