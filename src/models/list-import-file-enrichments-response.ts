import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importFileEnrichmentSchema, type ImportFileEnrichment } from "./import-file-enrichment.js";

export type ListImportFileEnrichmentsResponse = {
  /** A list of import file enrichment jobs. */
  items?: ImportFileEnrichment[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportFileEnrichmentsResponseSchema: Schema<ListImportFileEnrichmentsResponse> =
  s.object<ListImportFileEnrichmentsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => importFileEnrichmentSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
