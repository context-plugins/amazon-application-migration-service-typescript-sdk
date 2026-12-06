import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationAnalysisResultSource = {
  /** The VPC ID of the source resource. */
  vpcId?: string;
  /** The subnet ID of the source resource. */
  subnetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationAnalysisResultSourceSchema: Schema<NetworkMigrationAnalysisResultSource> =
  s.object<NetworkMigrationAnalysisResultSource>(
    {
      vpcId: s.optional(s.string()),
      subnetId: s.optional(s.string()),
      _keysMap: {
        vpcId: "vpcID",
        subnetId: "subnetID",
      },
    },
    { additionalProperties: s.json() },
  );
