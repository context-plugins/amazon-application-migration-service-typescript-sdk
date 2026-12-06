import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  associateApplicationsRequestSchema,
  type AssociateApplicationsRequest,
} from "../models/associate-applications-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createWaveRequestSchema, type CreateWaveRequest } from "../models/create-wave-request.js";
import { deleteWaveRequestSchema, type DeleteWaveRequest } from "../models/delete-wave-request.js";
import { listWavesRequestSchema, type ListWavesRequest } from "../models/list-waves-request.js";
import { listWavesResponseSchema, type ListWavesResponse } from "../models/list-waves-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  uninitializedAccountExceptionSchema,
  type UninitializedAccountException,
} from "../models/uninitialized-account-exception.js";
import { updateWaveRequestSchema, type UpdateWaveRequest } from "../models/update-wave-request.js";
import { waveSchema, type Wave } from "../models/wave.js";
import type { Servers } from "../servers.js";

export class Waves {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Applications
   *
   * @remarks
   * Associate applications to wave.
   *
   * @returns Success
   *
   * @throws {@link Waves.AssociateApplicationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  associateApplications(
    request: Waves.AssociateApplicationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Waves.AssociateApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/AssociateApplications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => associateApplicationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Waves.AssociateApplicationsError,
      },
      options,
    );
  }

  /**
   * Create Wave
   *
   * @remarks
   * Create wave.
   *
   * @returns Success
   *
   * @throws {@link Waves.CreateWaveError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createWave(
    request: Waves.CreateWaveRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Wave, Waves.CreateWaveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/CreateWave"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createWaveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: waveSchema },
        errorFactory: Waves.CreateWaveError,
      },
      options,
    );
  }

  /**
   * Delete Wave
   *
   * @remarks
   * Delete wave.
   *
   * @returns Success
   *
   * @throws {@link Waves.DeleteWaveError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteWave(
    request: Waves.DeleteWaveRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Waves.DeleteWaveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeleteWave"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteWaveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Waves.DeleteWaveError,
      },
      options,
    );
  }

  /**
   * List Waves
   *
   * @remarks
   * Retrieves all waves or multiple waves by ID.
   *
   * @returns Success
   *
   * @throws {@link Waves.ListWavesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listWaves(
    request: Waves.ListWavesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListWavesResponse, Waves.ListWavesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListWaves"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => listWavesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listWavesResponseSchema },
        errorFactory: Waves.ListWavesError,
      },
      options,
    );
  }

  /**
   * Update Wave
   *
   * @remarks
   * Update wave.
   *
   * @returns Success
   *
   * @throws {@link Waves.UpdateWaveError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateWave(
    request: Waves.UpdateWaveRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Wave, Waves.UpdateWaveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateWave"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateWaveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: waveSchema },
        errorFactory: Waves.UpdateWaveError,
      },
      options,
    );
  }
}

export namespace Waves {
  export type AssociateApplicationsRequestParams = {
    body?: AssociateApplicationsRequest;
  };

  export class AssociateApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateApplicationsError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type CreateWaveRequestParams = {
    body?: CreateWaveRequest;
  };

  export class CreateWaveError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWaveError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type DeleteWaveRequestParams = {
    body?: DeleteWaveRequest;
  };

  export class DeleteWaveError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWaveError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type ListWavesRequestParams = {
    body?: ListWavesRequest;
  };

  export class ListWavesError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWavesError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type UpdateWaveRequestParams = {
    body?: UpdateWaveRequest;
  };

  export class UpdateWaveError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWaveError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
