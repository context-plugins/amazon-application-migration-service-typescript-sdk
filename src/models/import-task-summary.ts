import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  importTaskSummaryApplicationsSchema,
  type ImportTaskSummaryApplications,
} from "./import-task-summary-applications.js";
import {
  importTaskSummaryServersSchema,
  type ImportTaskSummaryServers,
} from "./import-task-summary-servers.js";
import { importTaskSummaryWavesSchema, type ImportTaskSummaryWaves } from "./import-task-summary-waves.js";

export type ImportTaskSummary = {
  waves?: ImportTaskSummaryWaves;
  applications?: ImportTaskSummaryApplications;
  servers?: ImportTaskSummaryServers;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importTaskSummarySchema: Schema<ImportTaskSummary> = s.object<ImportTaskSummary>(
  {
    waves: s.optional(s.lazy(() => importTaskSummaryWavesSchema)),
    applications: s.optional(s.lazy(() => importTaskSummaryApplicationsSchema)),
    servers: s.optional(s.lazy(() => importTaskSummaryServersSchema)),
  },
  { additionalProperties: s.json() },
);
