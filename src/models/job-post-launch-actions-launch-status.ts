import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ssmDocumentSchema, type SsmDocument } from "./ssm-document.js";

export type JobPostLaunchActionsLaunchStatus = {
  ssmDocument?: SsmDocument;
  /** AWS Systems Manager Document type. */
  ssmDocumentType?: string;
  /** AWS Systems Manager Document's execution ID of the Job Post Launch Actions. */
  executionId?: string;
  /** AWS Systems Manager Document's execution status. */
  executionStatus?: string;
  /** AWS Systems Manager Document's failure reason. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobPostLaunchActionsLaunchStatusSchema: Schema<JobPostLaunchActionsLaunchStatus> =
  s.object<JobPostLaunchActionsLaunchStatus>(
    {
      ssmDocument: s.optional(s.lazy(() => ssmDocumentSchema)),
      ssmDocumentType: s.optional(s.string()),
      executionId: s.optional(s.string()),
      executionStatus: s.optional(s.string()),
      failureReason: s.optional(s.string()),
      _keysMap: {
        executionId: "executionID",
      },
    },
    { additionalProperties: s.json() },
  );
