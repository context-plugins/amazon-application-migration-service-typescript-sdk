import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceS3ConfigurationSchema, type SourceS3Configuration } from "./source-s3-configuration.js";

export type SourceConfiguration = {
  /** The source environment type. */
  sourceEnvironment: string;
  sourceS3Configuration: SourceS3Configuration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceConfigurationSchema: Schema<SourceConfiguration> = s.object<SourceConfiguration>(
  {
    sourceEnvironment: s.string(),
    sourceS3Configuration: sourceS3ConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
