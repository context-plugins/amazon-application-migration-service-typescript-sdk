import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeReplicationConfigurationTemplatesRequest = {
  /** Request to describe Replication Configuration template by template IDs. */
  replicationConfigurationTemplateIDs?: string[];
  /** Request to describe Replication Configuration template by max results. */
  maxResults?: number;
  /** Request to describe Replication Configuration template by next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationConfigurationTemplatesRequestSchema: Schema<DescribeReplicationConfigurationTemplatesRequest> =
  s.object<DescribeReplicationConfigurationTemplatesRequest>(
    {
      replicationConfigurationTemplateIDs: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
