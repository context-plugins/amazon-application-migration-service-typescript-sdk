import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorSsmCommandConfigSchema,
  type ConnectorSsmCommandConfig,
} from "./connector-ssm-command-config.js";

export type Connector = {
  /** Connector ID. */
  connectorId?: string;
  /** Connector name. */
  name?: string;
  /** Connector SSM instance ID. */
  ssmInstanceId?: string;
  /** Connector arn. */
  arn?: string;
  /** Connector tags. */
  tags?: Record<string, string>;
  ssmCommandConfig?: ConnectorSsmCommandConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorSchema: Schema<Connector> = s.object<Connector>(
  {
    connectorId: s.optional(s.string()),
    name: s.optional(s.string()),
    ssmInstanceId: s.optional(s.string()),
    arn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    ssmCommandConfig: s.optional(s.lazy(() => connectorSsmCommandConfigSchema)),
    _keysMap: {
      connectorId: "connectorID",
      ssmInstanceId: "ssmInstanceID",
    },
  },
  { additionalProperties: s.json() },
);
