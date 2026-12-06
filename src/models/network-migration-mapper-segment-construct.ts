import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationMapperSegmentConstruct = {
  /** The unique identifier of the construct. */
  constructId?: string;
  /** The type of the construct, such as VPC, subnet, security group, or route table. */
  constructType?: string;
  /** The name of the construct. */
  name?: string;
  /** A description of the construct. */
  description?: string;
  /** The logical identifier for the construct in the infrastructure code. */
  logicalId?: string;
  /** Whether this construct is excluded from the migration. */
  excluded?: boolean;
  /** The timestamp when the construct was created. */
  createdAt?: string;
  /** The timestamp when the construct was last updated. */
  updatedAt?: string;
  /** The properties and configuration of the construct. */
  properties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationMapperSegmentConstructSchema: Schema<NetworkMigrationMapperSegmentConstruct> =
  s.object<NetworkMigrationMapperSegmentConstruct>(
    {
      constructId: s.optional(s.string()),
      constructType: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      logicalId: s.optional(s.string()),
      excluded: s.optional(s.boolean()),
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      properties: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        constructId: "constructID",
        logicalId: "logicalID",
      },
    },
    { additionalProperties: s.json() },
  );
