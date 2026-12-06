import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorSsmCommandConfigSchema,
  type ConnectorSsmCommandConfig,
} from "./connector-ssm-command-config.js";

export type UpdateConnectorRequest = {
  /** Update Connector request connector ID. */
  connectorId: string;
  /** Update Connector request name. */
  name?: string;
  ssmCommandConfig?: ConnectorSsmCommandConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectorRequestSchema: Schema<UpdateConnectorRequest> = s.object<UpdateConnectorRequest>(
  {
    connectorId: s.string(),
    name: s.optional(s.string()),
    ssmCommandConfig: s.optional(s.lazy(() => connectorSsmCommandConfigSchema)),
    _keysMap: {
      connectorId: "connectorID",
    },
  },
  { additionalProperties: s.json() },
);
