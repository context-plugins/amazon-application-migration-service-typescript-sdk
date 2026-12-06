import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importErrorDataSchema, type ImportErrorData } from "./import-error-data.js";

export type ImportTaskError = {
  /** Import task error datetime. */
  errorDateTime?: string;
  /** Import task error type. */
  errorType?: string;
  errorData?: ImportErrorData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importTaskErrorSchema: Schema<ImportTaskError> = s.object<ImportTaskError>(
  {
    errorDateTime: s.optional(s.string()),
    errorType: s.optional(s.string()),
    errorData: s.optional(s.lazy(() => importErrorDataSchema)),
  },
  { additionalProperties: s.json() },
);
