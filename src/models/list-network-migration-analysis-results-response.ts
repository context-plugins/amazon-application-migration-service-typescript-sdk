import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationAnalysisResultSchema,
  type NetworkMigrationAnalysisResult,
} from "./network-migration-analysis-result.js";

export type ListNetworkMigrationAnalysisResultsResponse = {
  /** A list of network migration analysis results. */
  items?: NetworkMigrationAnalysisResult[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationAnalysisResultsResponseSchema: Schema<ListNetworkMigrationAnalysisResultsResponse> =
  s.object<ListNetworkMigrationAnalysisResultsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationAnalysisResultSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
