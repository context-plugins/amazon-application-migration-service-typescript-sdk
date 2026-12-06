import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ssmDocumentSchema, type SsmDocument } from "./ssm-document.js";

export type PostLaunchActions = {
  /** Deployment type in which AWS Systems Manager Documents will be executed. */
  deployment?: string;
  /** AWS Systems Manager Command's logs S3 log bucket. */
  s3LogBucket?: string;
  /** AWS Systems Manager Command's logs S3 output key prefix. */
  s3OutputKeyPrefix?: string;
  /** AWS Systems Manager Command's CloudWatch log group name. */
  cloudWatchLogGroupName?: string;
  /** AWS Systems Manager Documents. */
  ssmDocuments?: SsmDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postLaunchActionsSchema: Schema<PostLaunchActions> = s.object<PostLaunchActions>(
  {
    deployment: s.optional(s.string()),
    s3LogBucket: s.optional(s.string()),
    s3OutputKeyPrefix: s.optional(s.string()),
    cloudWatchLogGroupName: s.optional(s.string()),
    ssmDocuments: s.optional(s.array(s.lazy(() => ssmDocumentSchema))),
  },
  { additionalProperties: s.json() },
);
