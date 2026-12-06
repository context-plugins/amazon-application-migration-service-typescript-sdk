import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportTaskSchema, type ExportTask } from "./export-task.js";

export type StartExportResponse = {
  exportTask?: ExportTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startExportResponseSchema: Schema<StartExportResponse> = s.object<StartExportResponse>(
  {
    exportTask: s.optional(s.lazy(() => exportTaskSchema)),
  },
  { additionalProperties: s.json() },
);
