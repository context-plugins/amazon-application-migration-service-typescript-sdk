import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportTaskErrorSchema, type ExportTaskError } from "./export-task-error.js";

export type ListExportErrorsResponse = {
  /** List export errors response items. */
  items?: ExportTaskError[];
  /** List export errors response next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExportErrorsResponseSchema: Schema<ListExportErrorsResponse> =
  s.object<ListExportErrorsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => exportTaskErrorSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
