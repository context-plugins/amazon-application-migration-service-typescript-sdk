import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteJobRequest = {
  /** Request to delete Job from service by Job ID. */
  jobId: string;
  /** Request to delete Job from service by Account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteJobRequestSchema: Schema<DeleteJobRequest> = s.object<DeleteJobRequest>(
  {
    jobId: s.string(),
    accountId: s.optional(s.string()),
    _keysMap: {
      jobId: "jobID",
      accountId: "accountID",
    },
  },
  { additionalProperties: s.json() },
);
