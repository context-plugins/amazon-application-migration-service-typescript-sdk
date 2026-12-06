import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationMapperSegmentConstructSchema,
  type NetworkMigrationMapperSegmentConstruct,
} from "./network-migration-mapper-segment-construct.js";

export type GetNetworkMigrationMapperSegmentConstructResponse = {
  construct?: NetworkMigrationMapperSegmentConstruct;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkMigrationMapperSegmentConstructResponseSchema: Schema<GetNetworkMigrationMapperSegmentConstructResponse> =
  s.object<GetNetworkMigrationMapperSegmentConstructResponse>(
    {
      construct: s.optional(s.lazy(() => networkMigrationMapperSegmentConstructSchema)),
    },
    { additionalProperties: s.json() },
  );
