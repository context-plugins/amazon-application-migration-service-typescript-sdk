import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkMigrationFailedResourceDetailsSchema,
  type NetworkMigrationFailedResourceDetails,
} from "./network-migration-failed-resource-details.js";

export type NetworkMigrationDeployedStackDetails = {
  /** The current status of the deployed stack. */
  status?: string;
  /** The physical ID of the CloudFormation stack. */
  stackPhysicalId?: string;
  /** The logical ID of the stack. */
  stackLogicalId?: string;
  /** The ID of the segment that this stack was deployed for. */
  segmentId?: string;
  /** The target AWS account where the stack was deployed. */
  targetAccount?: string;
  /** A list of resources that failed to deploy. */
  failedResources?: NetworkMigrationFailedResourceDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationDeployedStackDetailsSchema: Schema<NetworkMigrationDeployedStackDetails> =
  s.object<NetworkMigrationDeployedStackDetails>(
    {
      status: s.optional(s.string()),
      stackPhysicalId: s.optional(s.string()),
      stackLogicalId: s.optional(s.string()),
      segmentId: s.optional(s.string()),
      targetAccount: s.optional(s.string()),
      failedResources: s.optional(s.array(s.lazy(() => networkMigrationFailedResourceDetailsSchema))),
      _keysMap: {
        stackPhysicalId: "stackPhysicalID",
        stackLogicalId: "stackLogicalID",
        segmentId: "segmentID",
      },
    },
    { additionalProperties: s.json() },
  );
