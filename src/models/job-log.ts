import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobLogEventDataSchema, type JobLogEventData } from "./job-log-event-data.js";

export type JobLog = {
  /** Job log event date and time. */
  logDateTime?: string;
  /** Job log event. */
  event?: string;
  eventData?: JobLogEventData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobLogSchema: Schema<JobLog> = s.object<JobLog>(
  {
    logDateTime: s.optional(s.string()),
    event: s.optional(s.string()),
    eventData: s.optional(s.lazy(() => jobLogEventDataSchema)),
  },
  { additionalProperties: s.json() },
);
