import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationCodeGenerationArtifactSchema,
  type NetworkMigrationCodeGenerationArtifact,
} from "./network-migration-code-generation-artifact.js";

export type NetworkMigrationCodeGenerationSegment = {
  /** The unique identifier of the code generation job. */
  jobId?: string;
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId?: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId?: string;
  /** The unique identifier of the segment. */
  segmentId?: string;
  /** The type of the segment. */
  segmentType?: string;
  /** The logical identifier for the segment. */
  logicalId?: string;
  /** The ID of the mapper segment that this code generation segment was created from. */
  mapperSegmentId?: string;
  /** A list of artifacts generated for this segment. */
  artifacts?: NetworkMigrationCodeGenerationArtifact[];
  /** A list of other segments that this segment depends on or references. */
  referencedSegments?: string[];
  /** The timestamp when the segment was created. */
  createdAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationCodeGenerationSegmentSchema: Schema<NetworkMigrationCodeGenerationSegment> =
  s.object<NetworkMigrationCodeGenerationSegment>(
    {
      jobId: s.optional(s.string()),
      networkMigrationExecutionId: s.optional(s.string()),
      networkMigrationDefinitionId: s.optional(s.string()),
      segmentId: s.optional(s.string()),
      segmentType: s.optional(s.string()),
      logicalId: s.optional(s.string()),
      mapperSegmentId: s.optional(s.string()),
      artifacts: s.optional(s.array(s.lazy(() => networkMigrationCodeGenerationArtifactSchema))),
      referencedSegments: s.optional(s.array(s.string())),
      createdAt: s.optional(s.string()),
      _keysMap: {
        jobId: "jobID",
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
        segmentId: "segmentID",
        logicalId: "logicalID",
        mapperSegmentId: "mapperSegmentID",
      },
    },
    { additionalProperties: s.json() },
  );
