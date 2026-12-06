import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVcenterClientRequest = {
  /** ID of resource to be deleted. */
  vcenterClientId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVcenterClientRequestSchema: Schema<DeleteVcenterClientRequest> =
  s.object<DeleteVcenterClientRequest>(
    {
      vcenterClientId: s.string(),
      _keysMap: {
        vcenterClientId: "vcenterClientID",
      },
    },
    { additionalProperties: s.json() },
  );
