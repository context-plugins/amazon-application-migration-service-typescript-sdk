import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { splitConstructSchema, type SplitConstruct } from "./split-construct.js";

export type SplitOperation = {
  /** The list of split targets with their CIDR blocks. */
  splitConstructs?: SplitConstruct[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const splitOperationSchema: Schema<SplitOperation> = s.object<SplitOperation>(
  {
    splitConstructs: s.optional(s.array(s.lazy(() => splitConstructSchema))),
  },
  { additionalProperties: s.json() },
);
