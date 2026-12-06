import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedAccountSchema, type ManagedAccount } from "./managed-account.js";

export type ListManagedAccountsResponse = {
  /** List managed accounts response items. */
  items: ManagedAccount[];
  /** List managed accounts response next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listManagedAccountsResponseSchema: Schema<ListManagedAccountsResponse> =
  s.object<ListManagedAccountsResponse>(
    {
      items: s.array(s.lazy(() => managedAccountSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
