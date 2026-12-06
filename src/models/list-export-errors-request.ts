import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListExportErrorsRequest = {
  /** List export errors request export id. */
  exportId: string;
  /** List export errors request max results. */
  maxResults?: number;
  /** List export errors request next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExportErrorsRequestSchema: Schema<ListExportErrorsRequest> =
  s.object<ListExportErrorsRequest>(
    {
      exportId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        exportId: "exportID",
      },
    },
    { additionalProperties: s.json() },
  );
