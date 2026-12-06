import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationCodeGenerationJobDetailsSchema,
  type NetworkMigrationCodeGenerationJobDetails,
} from "./network-migration-code-generation-job-details.js";

export type ListNetworkMigrationCodeGenerationsResponse = {
  /** A list of network migration code generation job details. */
  items?: NetworkMigrationCodeGenerationJobDetails[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkMigrationCodeGenerationsResponseSchema: Schema<ListNetworkMigrationCodeGenerationsResponse> =
  s.object<ListNetworkMigrationCodeGenerationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => networkMigrationCodeGenerationJobDetailsSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
