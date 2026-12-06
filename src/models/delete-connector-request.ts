import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteConnectorRequest = {
  /** Delete Connector request connector ID. */
  connectorId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConnectorRequestSchema: Schema<DeleteConnectorRequest> = s.object<DeleteConnectorRequest>(
  {
    connectorId: s.string(),
    _keysMap: {
      connectorId: "connectorID",
    },
  },
  { additionalProperties: s.json() },
);
