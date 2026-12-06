import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateApplicationsRequest = {
  /** Wave ID. */
  waveId: string;
  /** Application IDs list. */
  applicationIDs: string[];
  /** Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateApplicationsRequestSchema: Schema<DisassociateApplicationsRequest> =
  s.object<DisassociateApplicationsRequest>(
    {
      waveId: s.string(),
      applicationIDs: s.array(s.string()),
      accountId: s.optional(s.string()),
      _keysMap: {
        waveId: "waveID",
        accountId: "accountID",
      },
    },
    { additionalProperties: s.json() },
  );
