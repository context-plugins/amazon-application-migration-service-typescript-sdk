import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationMapperSegmentSchema,
  type NetworkMigrationMapperSegment,
} from "./network-migration-mapper-segment.js";

export type ListNetworkMigrationMapperSegmentsResponse = {
  /** A list of mapper segments. */
  items?: NetworkMigrationMapperSegment[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationMapperSegmentsResponseSchema: Schema<ListNetworkMigrationMapperSegmentsResponse> =
  s.object<ListNetworkMigrationMapperSegmentsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationMapperSegmentSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
