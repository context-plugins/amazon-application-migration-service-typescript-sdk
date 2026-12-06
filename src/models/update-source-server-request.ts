import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceServerConnectorActionSchema,
  type SourceServerConnectorAction,
} from "./source-server-connector-action.js";

export type UpdateSourceServerRequest = {
  /** Update Source Server request account ID. */
  accountId?: string;
  /** Update Source Server request source server ID. */
  sourceServerId: string;
  connectorAction?: SourceServerConnectorAction;
  /** Update Source Server request user provided ID. */
  userProvidedId?: string;
  /** Update Source Server request FQDN for action framework. */
  fqdnForActionFramework?: string;
  /** Update Source Server request platform operating system. */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSourceServerRequestSchema: Schema<UpdateSourceServerRequest> =
  s.object<UpdateSourceServerRequest>(
    {
      accountId: s.optional(s.string()),
      sourceServerId: s.string(),
      connectorAction: s.optional(s.lazy(() => sourceServerConnectorActionSchema)),
      userProvidedId: s.optional(s.string()),
      fqdnForActionFramework: s.optional(s.string()),
      platform: s.optional(s.string()),
      _keysMap: {
        accountId: "accountID",
        sourceServerId: "sourceServerID",
        userProvidedId: "userProvidedID",
      },
    },
    { additionalProperties: s.json() },
  );
