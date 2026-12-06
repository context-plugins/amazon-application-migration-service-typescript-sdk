import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationDeployerJobDetailsSchema,
  type NetworkMigrationDeployerJobDetails,
} from "./network-migration-deployer-job-details.js";

export type ListNetworkMigrationDeployerJobResponse = {
  /** A list of deployer job details. */
  items?: NetworkMigrationDeployerJobDetails[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationDeployerJobResponseSchema: Schema<ListNetworkMigrationDeployerJobResponse> =
  s.object<ListNetworkMigrationDeployerJobResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationDeployerJobDetailsSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
