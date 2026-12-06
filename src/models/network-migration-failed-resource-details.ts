import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationFailedResourceDetails = {
  /** The logical ID of the failed resource. */
  logicalId?: string;
  /** The status of the failed resource. */
  status?: string;
  /** The reason why the resource failed. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationFailedResourceDetailsSchema: Schema<NetworkMigrationFailedResourceDetails> =
  s.object<NetworkMigrationFailedResourceDetails>(
    {
      logicalId: s.optional(s.string()),
      status: s.optional(s.string()),
      statusReason: s.optional(s.string()),
      _keysMap: {
        logicalId: "logicalID",
      },
    },
    { additionalProperties: s.json() },
  );
