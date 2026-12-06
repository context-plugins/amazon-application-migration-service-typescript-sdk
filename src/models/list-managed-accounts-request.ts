import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListManagedAccountsRequest = {
  /** List managed accounts request max results. */
  maxResults?: number;
  /** List managed accounts request next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listManagedAccountsRequestSchema: Schema<ListManagedAccountsRequest> =
  s.object<ListManagedAccountsRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
