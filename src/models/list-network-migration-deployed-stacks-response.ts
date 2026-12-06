import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationDeployedStackDetailsSchema,
  type NetworkMigrationDeployedStackDetails,
} from "./network-migration-deployed-stack-details.js";

export type ListNetworkMigrationDeployedStacksResponse = {
  /** A list of deployed stack details including status and resources. */
  items?: NetworkMigrationDeployedStackDetails[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationDeployedStacksResponseSchema: Schema<ListNetworkMigrationDeployedStacksResponse> =
  s.object<ListNetworkMigrationDeployedStacksResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationDeployedStackDetailsSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
