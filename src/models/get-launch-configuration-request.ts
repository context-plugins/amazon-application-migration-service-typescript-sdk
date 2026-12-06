import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLaunchConfigurationRequest = {
  /** Request to get Launch Configuration information by Source Server ID. */
  sourceServerId: string;
  /** Request to get Launch Configuration information by Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLaunchConfigurationRequestSchema: Schema<GetLaunchConfigurationRequest> =
  s.object<GetLaunchConfigurationRequest>(
    {
      sourceServerId: s.string(),
      accountId: s.optional(s.string()),
      _keysMap: {
        sourceServerId: "sourceServerID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
