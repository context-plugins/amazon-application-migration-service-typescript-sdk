import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mergeOperationSchema, type MergeOperation } from "./merge-operation.js";
import { splitOperationSchema, type SplitOperation } from "./split-operation.js";
import { updateOperationSchema, type UpdateOperation } from "./update-operation.js";

/** Exactly one member is set. */
export type OperationUnion = {
  merge?: MergeOperation;
  split?: SplitOperation;
  delete?: Record<string, unknown>;
  update?: UpdateOperation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationUnionSchema: Schema<OperationUnion> = s.object<OperationUnion>(
  {
    merge: s.optional(s.lazy(() => mergeOperationSchema)),
    split: s.optional(s.lazy(() => splitOperationSchema)),
    delete: s.optional(s.record(s.string(), s.unknown())),
    update: s.optional(s.lazy(() => updateOperationSchema)),
  },
  { additionalProperties: s.json() },
);
