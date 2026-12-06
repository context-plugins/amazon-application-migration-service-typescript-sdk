import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fsxOntapConfigurationSchema, type FsxOntapConfiguration } from "./fsx-ontap-configuration.js";

export type StorageConfiguration = {
  /** Storage configuration storage type. */
  storageType: string;
  fsxOntapConfiguration?: FsxOntapConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageConfigurationSchema: Schema<StorageConfiguration> = s.object<StorageConfiguration>(
  {
    storageType: s.string(),
    fsxOntapConfiguration: s.optional(s.lazy(() => fsxOntapConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
