import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listImportFileEnrichmentsFiltersSchema,
  type ListImportFileEnrichmentsFilters,
} from "./list-import-file-enrichments-filters.js";

export type NetworkMigrationListImportFileEnrichmentsRequest = {
  filters?: ListImportFileEnrichmentsFilters;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationListImportFileEnrichmentsRequestSchema: Schema<NetworkMigrationListImportFileEnrichmentsRequest> =
  s.object<NetworkMigrationListImportFileEnrichmentsRequest>(
    {
      filters: s.optional(s.lazy(() => listImportFileEnrichmentsFiltersSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
