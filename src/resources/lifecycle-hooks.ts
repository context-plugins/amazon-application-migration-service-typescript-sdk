import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  listSourceServerActionsRequestSchema,
  type ListSourceServerActionsRequest,
} from "../models/list-source-server-actions-request.js";
import {
  listSourceServerActionsResponseSchema,
  type ListSourceServerActionsResponse,
} from "../models/list-source-server-actions-response.js";
import {
  listTemplateActionsRequestSchema,
  type ListTemplateActionsRequest,
} from "../models/list-template-actions-request.js";
import {
  listTemplateActionsResponseSchema,
  type ListTemplateActionsResponse,
} from "../models/list-template-actions-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  uninitializedAccountExceptionSchema,
  type UninitializedAccountException,
} from "../models/uninitialized-account-exception.js";
import type { Servers } from "../servers.js";

export class LifecycleHooks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Source Server Actions
   *
   * @remarks
   * List source server post migration custom actions.
   *
   * @returns Success
   *
   * @throws {@link LifecycleHooks.ListSourceServerActionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listSourceServerActions(
    request: LifecycleHooks.ListSourceServerActionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListSourceServerActionsResponse, LifecycleHooks.ListSourceServerActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListSourceServerActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listSourceServerActionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listSourceServerActionsResponseSchema },
        errorFactory: LifecycleHooks.ListSourceServerActionsError,
      },
      options,
    );
  }

  /**
   * List Template Actions
   *
   * @remarks
   * List template post migration custom actions.
   *
   * @returns Success
   *
   * @throws {@link LifecycleHooks.ListTemplateActionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTemplateActions(
    request: LifecycleHooks.ListTemplateActionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListTemplateActionsResponse, LifecycleHooks.ListTemplateActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListTemplateActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listTemplateActionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listTemplateActionsResponseSchema },
        errorFactory: LifecycleHooks.ListTemplateActionsError,
      },
      options,
    );
  }
}

export namespace LifecycleHooks {
  export type ListSourceServerActionsRequestParams = {
    body?: ListSourceServerActionsRequest;
  };

  export class ListSourceServerActionsError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSourceServerActionsError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type ListTemplateActionsRequestParams = {
    body?: ListTemplateActionsRequest;
  };

  export class ListTemplateActionsError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTemplateActionsError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }
}
