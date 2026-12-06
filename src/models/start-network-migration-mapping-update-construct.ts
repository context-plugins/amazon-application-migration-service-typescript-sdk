import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationUnionSchema, type OperationUnion } from "./operation-union.js";

export type StartNetworkMigrationMappingUpdateConstruct = {
  /** The ID of the segment containing the construct. */
  segmentId: string;
  /** The ID of the construct to update. */
  constructId: string;
  /** The type of the construct. */
  constructType: string;
  /** Exactly one member is set. */
  operation?: OperationUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNetworkMigrationMappingUpdateConstructSchema: Schema<StartNetworkMigrationMappingUpdateConstruct> =
  s.object<StartNetworkMigrationMappingUpdateConstruct>(
    {
      segmentId: s.string(),
      constructId: s.string(),
      constructType: s.string(),
      operation: s.optional(s.lazy(() => operationUnionSchema)),
      _keysMap: {
        segmentId: "segmentID",
        constructId: "constructID",
      },
    },
    { additionalProperties: s.json() },
  );
