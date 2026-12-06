import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationCodeGenerationSegmentSchema,
  type NetworkMigrationCodeGenerationSegment,
} from "./network-migration-code-generation-segment.js";

export type ListNetworkMigrationCodeGenerationSegmentsResponse = {
  /** A list of network migration code generation segments. */
  items?: NetworkMigrationCodeGenerationSegment[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationCodeGenerationSegmentsResponseSchema: Schema<ListNetworkMigrationCodeGenerationSegmentsResponse> =
  s.object<ListNetworkMigrationCodeGenerationSegmentsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationCodeGenerationSegmentSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
