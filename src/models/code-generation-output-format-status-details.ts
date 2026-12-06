import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeGenerationOutputFormatStatusDetails = {
  /** The status of the code generation for this output format. */
  status?: string;
  /** A list of detailed status information for the code generation. */
  statusDetailList?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeGenerationOutputFormatStatusDetailsSchema: Schema<CodeGenerationOutputFormatStatusDetails> =
  s.object<CodeGenerationOutputFormatStatusDetails>(
    {
      status: s.optional(s.string()),
      statusDetailList: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
