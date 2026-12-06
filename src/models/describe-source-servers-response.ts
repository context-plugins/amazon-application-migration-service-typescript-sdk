import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceServerSchema, type SourceServer } from "./source-server.js";

export type DescribeSourceServersResponse = {
  /** The list of returned Source Servers. */
  items?: SourceServer[];
  /** The token of the next Source Server to retrieve. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSourceServersResponseSchema: Schema<DescribeSourceServersResponse> =
  s.object<DescribeSourceServersResponse>(
    {
      items: s.optional(s.array(s.lazy(() => sourceServerSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
