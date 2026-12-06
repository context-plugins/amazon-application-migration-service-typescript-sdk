import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceServerConnectorAction = {
  /** Source Server connector action credentials secret arn. */
  credentialsSecretArn?: string;
  /** Source Server connector action connector arn. */
  connectorArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceServerConnectorActionSchema: Schema<SourceServerConnectorAction> =
  s.object<SourceServerConnectorAction>(
    {
      credentialsSecretArn: s.optional(s.string()),
      connectorArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
