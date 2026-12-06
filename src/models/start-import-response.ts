import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importTaskSchema, type ImportTask } from "./import-task.js";

export type StartImportResponse = {
  importTask?: ImportTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startImportResponseSchema: Schema<StartImportResponse> = s.object<StartImportResponse>(
  {
    importTask: s.optional(s.lazy(() => importTaskSchema)),
  },
  { additionalProperties: s.json() },
);
