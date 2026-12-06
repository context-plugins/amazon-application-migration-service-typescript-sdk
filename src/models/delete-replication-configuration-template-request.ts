import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteReplicationConfigurationTemplateRequest = {
  /**
   * Request to delete Replication Configuration Template from service by Replication Configuration
   * Template ID.
   */
  replicationConfigurationTemplateId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReplicationConfigurationTemplateRequestSchema: Schema<DeleteReplicationConfigurationTemplateRequest> =
  s.object<DeleteReplicationConfigurationTemplateRequest>(
    {
      replicationConfigurationTemplateId: s.string(),
      _keysMap: {
        replicationConfigurationTemplateId: "replicationConfigurationTemplateID",
      },
    },
    { additionalProperties: s.json() },
  );
