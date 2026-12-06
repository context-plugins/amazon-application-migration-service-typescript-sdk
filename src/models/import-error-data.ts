import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportErrorData = {
  /** Import error data source server ID. */
  sourceServerId?: string;
  /** Import error data application ID. */
  applicationId?: string;
  /** Import error data wave id. */
  waveId?: string;
  /** Import error data ec2 LaunchTemplate ID. */
  ec2LaunchTemplateId?: string;
  /** Import error data row number. */
  rowNumber?: number;
  /** Import error data raw error. */
  rawError?: string;
  /** Import error data source account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importErrorDataSchema: Schema<ImportErrorData> = s.object<ImportErrorData>(
  {
    sourceServerId: s.optional(s.string()),
    applicationId: s.optional(s.string()),
    waveId: s.optional(s.string()),
    ec2LaunchTemplateId: s.optional(s.string()),
    rowNumber: s.optional(s.int()),
    rawError: s.optional(s.string()),
    accountId: s.optional(s.string()),
    _keysMap: {
      sourceServerId: "sourceServerID",
      applicationId: "applicationID",
      waveId: "waveID",
      ec2LaunchTemplateId: "ec2LaunchTemplateID",
      accountId: "accountID",
    },
  },
  { additionalProperties: s.json() },
);
