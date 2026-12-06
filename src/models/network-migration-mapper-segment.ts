import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { checksumSchema, type Checksum } from "./checksum.js";
import { s3ConfigurationSchema, type S3Configuration } from "./s3-configuration.js";

export type NetworkMigrationMapperSegment = {
  /** The unique identifier of the job that created this segment. */
  jobId?: string;
  /** The unique identifier of the network migration execution. */
  networkMigrationExecutionId?: string;
  /** The unique identifier of the network migration definition. */
  networkMigrationDefinitionId?: string;
  /** The unique identifier of the segment. */
  segmentId?: string;
  /**
   * The category of the network migration segment. A segment groups the network constructs (such as
   * VPCs, subnets, and security groups) that are migrated together. Valid values: WORKLOAD,
   * APPLIANCE.
   */
  segmentType?: string;
  /** The name of the segment. */
  name?: string;
  /** A description of the segment. */
  description?: string;
  /** The logical identifier for the segment in the infrastructure code. */
  logicalId?: string;
  checksum?: Checksum;
  outputS3Configuration?: S3Configuration;
  /** The timestamp when the segment was created. */
  createdAt?: string;
  /** The timestamp when the segment was last updated. */
  updatedAt?: string;
  /** Scope tags for the segment. */
  scopeTags?: Record<string, string>;
  /** The target AWS account where this segment will be deployed. */
  targetAccount?: string;
  /** A list of other segments that this segment depends on or references. */
  referencedSegments?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationMapperSegmentSchema: Schema<NetworkMigrationMapperSegment> =
  s.object<NetworkMigrationMapperSegment>(
    {
      jobId: s.optional(s.string()),
      networkMigrationExecutionId: s.optional(s.string()),
      networkMigrationDefinitionId: s.optional(s.string()),
      segmentId: s.optional(s.string()),
      segmentType: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      logicalId: s.optional(s.string()),
      checksum: s.optional(s.lazy(() => checksumSchema)),
      outputS3Configuration: s.optional(s.lazy(() => s3ConfigurationSchema)),
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      scopeTags: s.optional(s.record(s.string(), s.string())),
      targetAccount: s.optional(s.string()),
      referencedSegments: s.optional(s.array(s.string())),
      _keysMap: {
        jobId: "jobID",
        networkMigrationExecutionId: "networkMigrationExecutionID",
        networkMigrationDefinitionId: "networkMigrationDefinitionID",
        segmentId: "segmentID",
        logicalId: "logicalID",
      },
    },
    { additionalProperties: s.json() },
  );
