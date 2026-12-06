import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkMigrationDefinitionSummary = {
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId?: string;
  /** The name of the network migration definition. */
  name?: string;
  /** The source environment configuration. */
  sourceEnvironment?: string;
  /** The Amazon Resource Name (ARN) of the network migration definition. */
  arn?: string;
  /** Tags assigned to the network migration definition. */
  tags?: Record<string, string>;
  /** Scope tags for the network migration definition. */
  scopeTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationDefinitionSummarySchema: Schema<NetworkMigrationDefinitionSummary> =
  s.object<NetworkMigrationDefinitionSummary>(
    {
      networkMigrationDefinitionId: s.optional(s.string()),
      name: s.optional(s.string()),
      sourceEnvironment: s.optional(s.string()),
      arn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      scopeTags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
      },
    },
    { additionalProperties: s.json() },
  );
