import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListImportErrorsRequest = {
  /** List import errors request import id. */
  importId: string;
  /** List import errors request max results. */
  maxResults?: number;
  /** List import errors request next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportErrorsRequestSchema: Schema<ListImportErrorsRequest> =
  s.object<ListImportErrorsRequest>(
    {
      importId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        importId: "importID",
      },
    },
    { additionalProperties: s.json() },
  );
