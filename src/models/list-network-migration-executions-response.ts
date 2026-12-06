import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationExecutionSchema,
  type NetworkMigrationExecution,
} from "./network-migration-execution.js";

export type ListNetworkMigrationExecutionsResponse = {
  /** A list of network migration execution details. */
  items?: NetworkMigrationExecution[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationExecutionsResponseSchema: Schema<ListNetworkMigrationExecutionsResponse> =
  s.object<ListNetworkMigrationExecutionsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationExecutionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
