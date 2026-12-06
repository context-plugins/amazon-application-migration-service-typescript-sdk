import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { applicationSchema, type Application } from "../models/application.js";
import {
  archiveApplicationRequestSchema,
  type ArchiveApplicationRequest,
} from "../models/archive-application-request.js";
import {
  associateSourceServersRequestSchema,
  type AssociateSourceServersRequest,
} from "../models/associate-source-servers-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createApplicationRequestSchema,
  type CreateApplicationRequest,
} from "../models/create-application-request.js";
import {
  deleteApplicationRequestSchema,
  type DeleteApplicationRequest,
} from "../models/delete-application-request.js";
import {
  disassociateSourceServersRequestSchema,
  type DisassociateSourceServersRequest,
} from "../models/disassociate-source-servers-request.js";
import {
  listApplicationsRequestSchema,
  type ListApplicationsRequest,
} from "../models/list-applications-request.js";
import {
  listApplicationsResponseSchema,
  type ListApplicationsResponse,
} from "../models/list-applications-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  unarchiveApplicationRequestSchema,
  type UnarchiveApplicationRequest,
} from "../models/unarchive-application-request.js";
import {
  uninitializedAccountExceptionSchema,
  type UninitializedAccountException,
} from "../models/uninitialized-account-exception.js";
import {
  updateApplicationRequestSchema,
  type UpdateApplicationRequest,
} from "../models/update-application-request.js";
import type { Servers } from "../servers.js";

export class Applications {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Archive Application
   *
   * @remarks
   * Archive application.
   *
   * @returns Success
   *
   * @throws {@link Applications.ArchiveApplicationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  archiveApplication(
    request: Applications.ArchiveApplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Application, Applications.ArchiveApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ArchiveApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => archiveApplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: applicationSchema },
        errorFactory: Applications.ArchiveApplicationError,
      },
      options,
    );
  }

  /**
   * Associate Source Servers
   *
   * @remarks
   * Associate source servers to application.
   *
   * @returns Success
   *
   * @throws {@link Applications.AssociateSourceServersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  associateSourceServers(
    request: Applications.AssociateSourceServersRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.AssociateSourceServersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/AssociateSourceServers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => associateSourceServersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Applications.AssociateSourceServersError,
      },
      options,
    );
  }

  /**
   * Create Application
   *
   * @remarks
   * Create application.
   *
   * @returns Success
   *
   * @throws {@link Applications.CreateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createApplication(
    request: Applications.CreateApplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Application, Applications.CreateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/CreateApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createApplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: applicationSchema },
        errorFactory: Applications.CreateApplicationError,
      },
      options,
    );
  }

  /**
   * Delete Application
   *
   * @remarks
   * Delete application.
   *
   * @returns Success
   *
   * @throws {@link Applications.DeleteApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteApplication(
    request: Applications.DeleteApplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.DeleteApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeleteApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteApplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Applications.DeleteApplicationError,
      },
      options,
    );
  }

  /**
   * Disassociate Source Servers
   *
   * @remarks
   * Disassociate source servers from application.
   *
   * @returns Success
   *
   * @throws {@link Applications.DisassociateSourceServersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  disassociateSourceServers(
    request: Applications.DisassociateSourceServersRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.DisassociateSourceServersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DisassociateSourceServers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disassociateSourceServersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Applications.DisassociateSourceServersError,
      },
      options,
    );
  }

  /**
   * List Applications
   *
   * @remarks
   * Retrieves all applications or multiple applications by ID.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListApplicationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listApplications(
    request: Applications.ListApplicationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListApplicationsResponse, Applications.ListApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListApplications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listApplicationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listApplicationsResponseSchema },
        errorFactory: Applications.ListApplicationsError,
      },
      options,
    );
  }

  /**
   * Unarchive Application
   *
   * @remarks
   * Unarchive application.
   *
   * @returns Success
   *
   * @throws {@link Applications.UnarchiveApplicationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  unarchiveApplication(
    request: Applications.UnarchiveApplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Application, Applications.UnarchiveApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UnarchiveApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => unarchiveApplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: applicationSchema },
        errorFactory: Applications.UnarchiveApplicationError,
      },
      options,
    );
  }

  /**
   * Update Application
   *
   * @remarks
   * Update application.
   *
   * @returns Success
   *
   * @throws {@link Applications.UpdateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateApplication(
    request: Applications.UpdateApplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Application, Applications.UpdateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateApplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: applicationSchema },
        errorFactory: Applications.UpdateApplicationError,
      },
      options,
    );
  }
}

export namespace Applications {
  export type ArchiveApplicationRequestParams = {
    body?: ArchiveApplicationRequest;
  };

  export class ArchiveApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArchiveApplicationError> = [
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

  export type AssociateSourceServersRequestParams = {
    body?: AssociateSourceServersRequest;
  };

  export class AssociateSourceServersError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateSourceServersError> = [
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

  export type CreateApplicationRequestParams = {
    body?: CreateApplicationRequest;
  };

  export class CreateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApplicationError> = [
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

  export type DeleteApplicationRequestParams = {
    body?: DeleteApplicationRequest;
  };

  export class DeleteApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationError> = [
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

  export type DisassociateSourceServersRequestParams = {
    body?: DisassociateSourceServersRequest;
  };

  export class DisassociateSourceServersError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateSourceServersError> = [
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

  export type ListApplicationsRequestParams = {
    body?: ListApplicationsRequest;
  };

  export class ListApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationsError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type UnarchiveApplicationRequestParams = {
    body?: UnarchiveApplicationRequest;
  };

  export class UnarchiveApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnarchiveApplicationError> = [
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

  export type UpdateApplicationRequestParams = {
    body?: UpdateApplicationRequest;
  };

  export class UpdateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApplicationError> = [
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
