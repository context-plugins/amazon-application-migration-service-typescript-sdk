import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationMappingUpdateJobDetailsSchema,
  type NetworkMigrationMappingUpdateJobDetails,
} from "./network-migration-mapping-update-job-details.js";

export type ListNetworkMigrationMappingUpdatesResponse = {
  /** A list of mapping update job details. */
  items?: NetworkMigrationMappingUpdateJobDetails[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationMappingUpdatesResponseSchema: Schema<ListNetworkMigrationMappingUpdatesResponse> =
  s.object<ListNetworkMigrationMappingUpdatesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationMappingUpdateJobDetailsSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
