import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataReplicationInfoSchema, type DataReplicationInfo } from "./data-replication-info.js";
import { launchedInstanceSchema, type LaunchedInstance } from "./launched-instance.js";
import { lifeCycleSchema, type LifeCycle } from "./life-cycle.js";
import { sourcePropertiesSchema, type SourceProperties } from "./source-properties.js";
import {
  sourceServerConnectorActionSchema,
  type SourceServerConnectorAction,
} from "./source-server-connector-action.js";

export type SourceServer = {
  /** Source server ID. */
  sourceServerId?: string;
  /** Source server ARN. */
  arn?: string;
  /** Source server archived status. */
  isArchived?: boolean;
  /** Source server Tags. */
  tags?: Record<string, string>;
  launchedInstance?: LaunchedInstance;
  dataReplicationInfo?: DataReplicationInfo;
  lifeCycle?: LifeCycle;
  sourceProperties?: SourceProperties;
  /** Source server replication type. */
  replicationType?: string;
  /** Source server vCenter client id. */
  vcenterClientId?: string;
  /** Source server application ID. */
  applicationId?: string;
  /** Source server user provided ID. */
  userProvidedId?: string;
  /** Source server fqdn for action framework. */
  fqdnForActionFramework?: string;
  connectorAction?: SourceServerConnectorAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceServerSchema: Schema<SourceServer> = s.object<SourceServer>(
  {
    sourceServerId: s.optional(s.string()),
    arn: s.optional(s.string()),
    isArchived: s.optional(s.boolean()),
    tags: s.optional(s.record(s.string(), s.string())),
    launchedInstance: s.optional(s.lazy(() => launchedInstanceSchema)),
    dataReplicationInfo: s.optional(s.lazy(() => dataReplicationInfoSchema)),
    lifeCycle: s.optional(s.lazy(() => lifeCycleSchema)),
    sourceProperties: s.optional(s.lazy(() => sourcePropertiesSchema)),
    replicationType: s.optional(s.string()),
    vcenterClientId: s.optional(s.string()),
    applicationId: s.optional(s.string()),
    userProvidedId: s.optional(s.string()),
    fqdnForActionFramework: s.optional(s.string()),
    connectorAction: s.optional(s.lazy(() => sourceServerConnectorActionSchema)),
    _keysMap: {
      sourceServerId: "sourceServerID",
      vcenterClientId: "vcenterClientID",
      applicationId: "applicationID",
      userProvidedId: "userProvidedID",
    },
  },
  { additionalProperties: s.json() },
);
