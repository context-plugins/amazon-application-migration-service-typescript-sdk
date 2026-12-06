import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationMapperSegmentConstructSchema,
  type NetworkMigrationMapperSegmentConstruct,
} from "./network-migration-mapper-segment-construct.js";

export type ListNetworkMigrationMapperSegmentConstructsResponse = {
  /** A list of mapper segment constructs. */
  items?: NetworkMigrationMapperSegmentConstruct[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationMapperSegmentConstructsResponseSchema: Schema<ListNetworkMigrationMapperSegmentConstructsResponse> =
  s.object<ListNetworkMigrationMapperSegmentConstructsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationMapperSegmentConstructSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
