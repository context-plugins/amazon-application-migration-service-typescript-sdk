import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importTaskSchema, type ImportTask } from "./import-task.js";

export type ListImportsResponse = {
  /** List import response items. */
  items?: ImportTask[];
  /** List import response next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportsResponseSchema: Schema<ListImportsResponse> = s.object<ListImportsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => importTaskSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
