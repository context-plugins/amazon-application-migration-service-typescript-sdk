import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportErrorDataSchema, type ExportErrorData } from "./export-error-data.js";

export type ExportTaskError = {
  /** Export task error datetime. */
  errorDateTime?: string;
  errorData?: ExportErrorData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTaskErrorSchema: Schema<ExportTaskError> = s.object<ExportTaskError>(
  {
    errorDateTime: s.optional(s.string()),
    errorData: s.optional(s.lazy(() => exportErrorDataSchema)),
  },
  { additionalProperties: s.json() },
);
