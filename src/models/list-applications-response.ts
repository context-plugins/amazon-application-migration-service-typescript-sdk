import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSchema, type Application } from "./application.js";

export type ListApplicationsResponse = {
  /** Applications list. */
  items?: Application[];
  /** Response next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsResponseSchema: Schema<ListApplicationsResponse> =
  s.object<ListApplicationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => applicationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
