import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3BucketSourceSchema, type S3BucketSource } from "./s3-bucket-source.js";

export type StartImportRequest = {
  /** Start import request client token. */
  clientToken?: string;
  s3BucketSource: S3BucketSource;
  /** Start import request tags. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startImportRequestSchema: Schema<StartImportRequest> = s.object<StartImportRequest>(
  {
    clientToken: s.optional(s.string()),
    s3BucketSource: s3BucketSourceSchema,
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
