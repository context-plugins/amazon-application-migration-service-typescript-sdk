import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastKnownCheckSchema, type LastKnownCheck } from "./last-known-check.js";

export type LaunchedInstance = {
  /** Launched instance EC2 ID. */
  ec2InstanceId?: string;
  /** Launched instance Job ID. */
  jobId?: string;
  /** Launched instance first boot. */
  firstBoot?: string;
  /** Launched instance last known checks. */
  lastKnownChecks?: LastKnownCheck[];
  /** Launched instance last known FSx checks status. */
  lastKnownFsxChecksStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchedInstanceSchema: Schema<LaunchedInstance> = s.object<LaunchedInstance>(
  {
    ec2InstanceId: s.optional(s.string()),
    jobId: s.optional(s.string()),
    firstBoot: s.optional(s.string()),
    lastKnownChecks: s.optional(s.array(s.lazy(() => lastKnownCheckSchema))),
    lastKnownFsxChecksStatus: s.optional(s.string()),
    _keysMap: {
      ec2InstanceId: "ec2InstanceID",
      jobId: "jobID",
    },
  },
  { additionalProperties: s.json() },
);
