import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { waveSchema, type Wave } from "./wave.js";

export type ListWavesResponse = {
  /** Waves list. */
  items?: Wave[];
  /** Response next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWavesResponseSchema: Schema<ListWavesResponse> = s.object<ListWavesResponse>(
  {
    items: s.optional(s.array(s.lazy(() => waveSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
