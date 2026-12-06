import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationAggregatedStatusSchema,
  type ApplicationAggregatedStatus,
} from "./application-aggregated-status.js";

export type Application = {
  /** Application ID. */
  applicationId?: string;
  /** Application ARN. */
  arn?: string;
  /** Application name. */
  name?: string;
  /** Application description. */
  description?: string;
  /** Application archival status. */
  isArchived?: boolean;
  applicationAggregatedStatus?: ApplicationAggregatedStatus;
  /** Application creation dateTime. */
  creationDateTime?: string;
  /** Application last modified dateTime. */
  lastModifiedDateTime?: string;
  /** Application tags. */
  tags?: Record<string, string>;
  /** Application wave ID. */
  waveId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSchema: Schema<Application> = s.object<Application>(
  {
    applicationId: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    isArchived: s.optional(s.boolean()),
    applicationAggregatedStatus: s.optional(s.lazy(() => applicationAggregatedStatusSchema)),
    creationDateTime: s.optional(s.string()),
    lastModifiedDateTime: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    waveId: s.optional(s.string()),
    _keysMap: {
      applicationId: "applicationID",
      waveId: "waveID",
    },
  },
  { additionalProperties: s.json() },
);
