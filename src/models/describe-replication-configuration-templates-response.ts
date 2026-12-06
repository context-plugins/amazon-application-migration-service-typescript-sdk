import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationConfigurationTemplateSchema,
  type ReplicationConfigurationTemplate,
} from "./replication-configuration-template.js";

export type DescribeReplicationConfigurationTemplatesResponse = {
  /** Request to describe Replication Configuration template by items. */
  items?: ReplicationConfigurationTemplate[];
  /** Request to describe Replication Configuration template by next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationConfigurationTemplatesResponseSchema: Schema<DescribeReplicationConfigurationTemplatesResponse> =
  s.object<DescribeReplicationConfigurationTemplatesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => replicationConfigurationTemplateSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
