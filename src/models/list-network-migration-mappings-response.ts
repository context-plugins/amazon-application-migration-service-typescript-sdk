import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationMappingJobDetailsSchema,
  type NetworkMigrationMappingJobDetails,
} from "./network-migration-mapping-job-details.js";

export type ListNetworkMigrationMappingsResponse = {
  /** A list of network migration mapping job details. */
  items?: NetworkMigrationMappingJobDetails[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationMappingsResponseSchema: Schema<ListNetworkMigrationMappingsResponse> =
  s.object<ListNetworkMigrationMappingsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationMappingJobDetailsSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
