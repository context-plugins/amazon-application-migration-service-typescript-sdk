import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededException = {
  message?: string;
  code?: string;
  /** Exceeded the service quota resource ID. */
  resourceId?: string;
  /** Exceeded the service quota resource type. */
  resourceType?: string;
  /** Exceeded the service quota service code. */
  serviceCode?: string;
  /** Exceeded the service quota code. */
  quotaCode?: string;
  /** Exceeded the service quota value. */
  quotaValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionSchema: Schema<ServiceQuotaExceededException> =
  s.object<ServiceQuotaExceededException>(
    {
      message: s.optional(s.string()),
      code: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      serviceCode: s.optional(s.string()),
      quotaCode: s.optional(s.string()),
      quotaValue: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
