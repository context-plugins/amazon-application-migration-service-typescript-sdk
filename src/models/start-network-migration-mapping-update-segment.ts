import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartNetworkMigrationMappingUpdateSegment = {
  /** The ID of the segment to update. */
  segmentId: string;
  /** The updated target AWS account for the segment. */
  targetAccount?: string;
  /** The updated scope tags for the segment. */
  scopeTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNetworkMigrationMappingUpdateSegmentSchema: Schema<StartNetworkMigrationMappingUpdateSegment> =
  s.object<StartNetworkMigrationMappingUpdateSegment>(
    {
      segmentId: s.string(),
      targetAccount: s.optional(s.string()),
      scopeTags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        segmentId: "segmentID",
      },
    },
    { additionalProperties: s.json() },
  );
