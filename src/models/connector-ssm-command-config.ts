import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorSsmCommandConfig = {
  /** Connector SSM command config S3 output enabled. */
  s3OutputEnabled: boolean;
  /** Connector SSM command config output S3 bucket name. */
  outputS3BucketName?: string;
  /** Connector SSM command config CloudWatch output enabled. */
  cloudWatchOutputEnabled: boolean;
  /** Connector SSM command config CloudWatch log group name. */
  cloudWatchLogGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorSsmCommandConfigSchema: Schema<ConnectorSsmCommandConfig> =
  s.object<ConnectorSsmCommandConfig>(
    {
      s3OutputEnabled: s.boolean(),
      outputS3BucketName: s.optional(s.string()),
      cloudWatchOutputEnabled: s.boolean(),
      cloudWatchLogGroupName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
