import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeSourceServersRequestFilters = {
  /** Request to filter Source Servers list by Source Server ID. */
  sourceServerIDs?: string[];
  /** Request to filter Source Servers list by archived. */
  isArchived?: boolean;
  /** Request to filter Source Servers list by replication type. */
  replicationTypes?: string[];
  /** Request to filter Source Servers list by life cycle states. */
  lifeCycleStates?: string[];
  /** Request to filter Source Servers list by application IDs. */
  applicationIDs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSourceServersRequestFiltersSchema: Schema<DescribeSourceServersRequestFilters> =
  s.object<DescribeSourceServersRequestFilters>(
    {
      sourceServerIDs: s.optional(s.array(s.string())),
      isArchived: s.optional(s.boolean()),
      replicationTypes: s.optional(s.array(s.string())),
      lifeCycleStates: s.optional(s.array(s.string())),
      applicationIDs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
