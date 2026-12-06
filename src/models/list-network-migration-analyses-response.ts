import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationAnalysisJobDetailsSchema,
  type NetworkMigrationAnalysisJobDetails,
} from "./network-migration-analysis-job-details.js";

export type ListNetworkMigrationAnalysesResponse = {
  /** A list of network migration analysis job details. */
  items?: NetworkMigrationAnalysisJobDetails[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationAnalysesResponseSchema: Schema<ListNetworkMigrationAnalysesResponse> =
  s.object<ListNetworkMigrationAnalysesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationAnalysisJobDetailsSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
