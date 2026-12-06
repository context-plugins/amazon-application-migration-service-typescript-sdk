import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListConnectorsRequestFilters = {
  /** List Connectors Request Filters connector IDs. */
  connectorIDs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorsRequestFiltersSchema: Schema<ListConnectorsRequestFilters> =
  s.object<ListConnectorsRequestFilters>(
    {
      connectorIDs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
