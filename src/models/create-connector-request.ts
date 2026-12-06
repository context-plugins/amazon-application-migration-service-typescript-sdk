import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorSsmCommandConfigSchema,
  type ConnectorSsmCommandConfig,
} from "./connector-ssm-command-config.js";

export type CreateConnectorRequest = {
  /** Create Connector request name. */
  name: string;
  /** Create Connector request SSM instance ID. */
  ssmInstanceId: string;
  /** Create Connector request tags. */
  tags?: Record<string, string>;
  ssmCommandConfig?: ConnectorSsmCommandConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConnectorRequestSchema: Schema<CreateConnectorRequest> = s.object<CreateConnectorRequest>(
  {
    name: s.string(),
    ssmInstanceId: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    ssmCommandConfig: s.optional(s.lazy(() => connectorSsmCommandConfigSchema)),
    _keysMap: {
      ssmInstanceId: "ssmInstanceID",
    },
  },
  { additionalProperties: s.json() },
);
