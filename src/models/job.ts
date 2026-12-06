import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participatingServerSchema, type ParticipatingServer } from "./participating-server.js";

export type Job = {
  /** Job ID. */
  jobId: string;
  /** the ARN of the specific Job. */
  arn?: string;
  /** Job type. */
  type?: string;
  /** Job initiated by field. */
  initiatedBy?: string;
  /** Job creation time. */
  creationDateTime?: string;
  /** Job end time. */
  endDateTime?: string;
  /** Job status. */
  status?: string;
  /** Servers participating in a specific Job. */
  participatingServers?: ParticipatingServer[];
  /** Tags associated with specific Job. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSchema: Schema<Job> = s.object<Job>(
  {
    jobId: s.string(),
    arn: s.optional(s.string()),
    type: s.optional(s.string()),
    initiatedBy: s.optional(s.string()),
    creationDateTime: s.optional(s.string()),
    endDateTime: s.optional(s.string()),
    status: s.optional(s.string()),
    participatingServers: s.optional(s.array(s.lazy(() => participatingServerSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      jobId: "jobID",
    },
  },
  { additionalProperties: s.json() },
);
