import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vcenterClientSchema, type VcenterClient } from "./vcenter-client.js";

export type DescribeVcenterClientsResponse = {
  /** List of items returned by DescribeVcenterClients. */
  items?: VcenterClient[];
  /** Next pagination token returned from DescribeVcenterClients. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVcenterClientsResponseSchema: Schema<DescribeVcenterClientsResponse> =
  s.object<DescribeVcenterClientsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => vcenterClientSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
