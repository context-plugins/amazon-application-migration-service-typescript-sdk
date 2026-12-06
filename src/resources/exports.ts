import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  listExportErrorsRequestSchema,
  type ListExportErrorsRequest,
} from "../models/list-export-errors-request.js";
import {
  listExportErrorsResponseSchema,
  type ListExportErrorsResponse,
} from "../models/list-export-errors-response.js";
import {
  uninitializedAccountExceptionSchema,
  type UninitializedAccountException,
} from "../models/uninitialized-account-exception.js";
import type { Servers } from "../servers.js";

export class Exports {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Export Errors
   *
   * @remarks
   * List export errors.
   *
   * @returns Success
   *
   * @throws {@link Exports.ListExportErrorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listExportErrors(
    request: Exports.ListExportErrorsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListExportErrorsResponse, Exports.ListExportErrorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListExportErrors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listExportErrorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listExportErrorsResponseSchema },
        errorFactory: Exports.ListExportErrorsError,
      },
      options,
    );
  }
}

export namespace Exports {
  export type ListExportErrorsRequestParams = {
    body?: ListExportErrorsRequest;
  };

  export class ListExportErrorsError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExportErrorsError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }
}
