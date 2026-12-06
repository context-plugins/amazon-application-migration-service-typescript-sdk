import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationDefinitionSummarySchema,
  type NetworkMigrationDefinitionSummary,
} from "./network-migration-definition-summary.js";

export type ListNetworkMigrationDefinitionsResponse = {
  /** A list of network migration definition summaries. */
  items?: NetworkMigrationDefinitionSummary[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationDefinitionsResponseSchema: Schema<ListNetworkMigrationDefinitionsResponse> =
  s.object<ListNetworkMigrationDefinitionsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationDefinitionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
