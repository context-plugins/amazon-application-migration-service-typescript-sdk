import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceServerActionDocumentSchema,
  type SourceServerActionDocument,
} from "./source-server-action-document.js";

export type ListSourceServerActionsResponse = {
  /** List of source server post migration custom actions. */
  items?: SourceServerActionDocument[];
  /** Next token returned when listing source server post migration custom actions. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourceServerActionsResponseSchema: Schema<ListSourceServerActionsResponse> =
  s.object<ListSourceServerActionsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => sourceServerActionDocumentSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
