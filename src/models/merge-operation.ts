import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mergeConstructSchema, type MergeConstruct } from "./merge-construct.js";

export type MergeOperation = {
  /** The list of constructs to merge into the target. */
  mergeConstructs?: MergeConstruct[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeOperationSchema: Schema<MergeOperation> = s.object<MergeOperation>(
  {
    mergeConstructs: s.optional(s.array(s.lazy(() => mergeConstructSchema))),
  },
  { additionalProperties: s.json() },
);
