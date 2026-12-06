import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importTaskErrorSchema, type ImportTaskError } from "./import-task-error.js";

export type ListImportErrorsResponse = {
  /** List imports errors response items. */
  items?: ImportTaskError[];
  /** List imports errors response next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportErrorsResponseSchema: Schema<ListImportErrorsResponse> =
  s.object<ListImportErrorsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => importTaskErrorSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
