import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MergeConstruct = {
  /** The segment ID of the construct to merge. */
  segmentId?: string;
  /** The construct ID to merge. */
  constructId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeConstructSchema: Schema<MergeConstruct> = s.object<MergeConstruct>(
  {
    segmentId: s.optional(s.string()),
    constructId: s.optional(s.string()),
    _keysMap: {
      segmentId: "segmentID",
      constructId: "constructID",
    },
  },
  { additionalProperties: s.json() },
);
