import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templateActionDocumentSchema, type TemplateActionDocument } from "./template-action-document.js";

export type ListTemplateActionsResponse = {
  /** List of template post migration custom actions. */
  items?: TemplateActionDocument[];
  /** Next token returned when listing template post migration custom actions. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTemplateActionsResponseSchema: Schema<ListTemplateActionsResponse> =
  s.object<ListTemplateActionsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => templateActionDocumentSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
