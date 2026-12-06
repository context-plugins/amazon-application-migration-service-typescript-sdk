import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateApplicationRequest = {
  /** Application name. */
  name: string;
  /** Application description. */
  description?: string;
  /** Application tags. */
  tags?: Record<string, string>;
  /** Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApplicationRequestSchema: Schema<CreateApplicationRequest> =
  s.object<CreateApplicationRequest>(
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
