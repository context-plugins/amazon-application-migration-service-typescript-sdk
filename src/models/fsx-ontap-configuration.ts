import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FsxOntapConfiguration = {
  /** FSx ONTAP configuration storage virtual machine ID. */
  storageVirtualMachineId: string;
  /** FSx ONTAP configuration credentials secret ARN. */
  credentialsSecretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fsxOntapConfigurationSchema: Schema<FsxOntapConfiguration> = s.object<FsxOntapConfiguration>(
  {
    storageVirtualMachineId: s.string(),
    credentialsSecretArn: s.string(),
  },
  { additionalProperties: s.json() },
);
