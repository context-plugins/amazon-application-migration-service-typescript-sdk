import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { checksumSchema, type Checksum } from "./checksum.js";
import { s3ConfigurationSchema, type S3Configuration } from "./s3-configuration.js";

export type NetworkMigrationCodeGenerationArtifact = {
  /** The unique identifier of the artifact. */
  artifactId?: string;
  /** The type of the generated artifact. */
  artifactType?: string;
  /** The sub-type of the artifact for further classification. */
  artifactSubType?: string;
  /** The logical identifier for the artifact. */
  logicalId?: string;
  outputS3Configuration?: S3Configuration;
  checksum?: Checksum;
  /** The timestamp when the artifact was created. */
  createdAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkMigrationCodeGenerationArtifactSchema: Schema<NetworkMigrationCodeGenerationArtifact> =
  s.object<NetworkMigrationCodeGenerationArtifact>(
    {
      artifactId: s.optional(s.string()),
      artifactType: s.optional(s.string()),
      artifactSubType: s.optional(s.string()),
      logicalId: s.optional(s.string()),
      outputS3Configuration: s.optional(s.lazy(() => s3ConfigurationSchema)),
      checksum: s.optional(s.lazy(() => checksumSchema)),
      createdAt: s.optional(s.string()),
      _keysMap: {
        artifactId: "artifactID",
        logicalId: "logicalID",
      },
    },
    { additionalProperties: s.json() },
  );
