import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createReplicationConfigurationTemplateRequestSchema,
  type CreateReplicationConfigurationTemplateRequest,
} from "../models/create-replication-configuration-template-request.js";
import {
  deleteReplicationConfigurationTemplateRequestSchema,
  type DeleteReplicationConfigurationTemplateRequest,
} from "../models/delete-replication-configuration-template-request.js";
import {
  describeReplicationConfigurationTemplatesRequestSchema,
  type DescribeReplicationConfigurationTemplatesRequest,
} from "../models/describe-replication-configuration-templates-request.js";
import {
  describeReplicationConfigurationTemplatesResponseSchema,
  type DescribeReplicationConfigurationTemplatesResponse,
} from "../models/describe-replication-configuration-templates-response.js";
import {
  getReplicationConfigurationRequestSchema,
  type GetReplicationConfigurationRequest,
} from "../models/get-replication-configuration-request.js";
import {
  replicationConfigurationTemplateSchema,
  type ReplicationConfigurationTemplate,
} from "../models/replication-configuration-template.js";
import {
  replicationConfigurationSchema,
  type ReplicationConfiguration,
} from "../models/replication-configuration.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  retryDataReplicationRequestSchema,
  type RetryDataReplicationRequest,
} from "../models/retry-data-replication-request.js";
import { sourceServerSchema, type SourceServer } from "../models/source-server.js";
import {
  uninitializedAccountExceptionSchema,
  type UninitializedAccountException,
} from "../models/uninitialized-account-exception.js";
import {
  updateReplicationConfigurationRequestSchema,
  type UpdateReplicationConfigurationRequest,
} from "../models/update-replication-configuration-request.js";
import {
  updateReplicationConfigurationTemplateRequestSchema,
  type UpdateReplicationConfigurationTemplateRequest,
} from "../models/update-replication-configuration-template-request.js";
import type { Servers } from "../servers.js";

export class Replication {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Replication Configuration Template
   *
   * @remarks
   * Creates a new ReplicationConfigurationTemplate.
   *
   * @returns Success
   *
   * @throws {@link Replication.CreateReplicationConfigurationTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createReplicationConfigurationTemplate(
    request: Replication.CreateReplicationConfigurationTemplateRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ReplicationConfigurationTemplate, Replication.CreateReplicationConfigurationTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/CreateReplicationConfigurationTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createReplicationConfigurationTemplateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: replicationConfigurationTemplateSchema },
        errorFactory: Replication.CreateReplicationConfigurationTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Replication Configuration Template
   *
   * @remarks
   * Deletes a single Replication Configuration Template by ID
   *
   * @returns Success
   *
   * @throws {@link Replication.DeleteReplicationConfigurationTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteReplicationConfigurationTemplate(
    request: Replication.DeleteReplicationConfigurationTemplateRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Replication.DeleteReplicationConfigurationTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeleteReplicationConfigurationTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteReplicationConfigurationTemplateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Replication.DeleteReplicationConfigurationTemplateError,
      },
      options,
    );
  }

  /**
   * Describe Replication Configuration Templates
   *
   * @remarks
   * Lists all ReplicationConfigurationTemplates, filtered by replication configuration template
   * IDs.
   *
   * @returns Success
   *
   * @throws {@link Replication.DescribeReplicationConfigurationTemplatesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeReplicationConfigurationTemplates(
    request: Replication.DescribeReplicationConfigurationTemplatesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeReplicationConfigurationTemplatesResponse,
    Replication.DescribeReplicationConfigurationTemplatesError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DescribeReplicationConfigurationTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeReplicationConfigurationTemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeReplicationConfigurationTemplatesResponseSchema },
        errorFactory: Replication.DescribeReplicationConfigurationTemplatesError,
      },
      options,
    );
  }

  /**
   * Get Replication Configuration
   *
   * @remarks
   * Lists all ReplicationConfigurations, filtered by Source Server ID.
   *
   * @returns Success
   *
   * @throws {@link Replication.GetReplicationConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getReplicationConfiguration(
    request: Replication.GetReplicationConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ReplicationConfiguration, Replication.GetReplicationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/GetReplicationConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getReplicationConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: replicationConfigurationSchema },
        errorFactory: Replication.GetReplicationConfigurationError,
      },
      options,
    );
  }

  /**
   * Retry Data Replication
   *
   * @remarks
   * Causes the data replication initiation sequence to begin immediately upon next Handshake for
   * specified SourceServer IDs, regardless of when the previous initiation started. This command
   * will not work if the SourceServer is not stalled or is in a DISCONNECTED or STOPPED state.
   *
   * @returns Success
   *
   * @throws {@link Replication.RetryDataReplicationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  retryDataReplication(
    request: Replication.RetryDataReplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, Replication.RetryDataReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/RetryDataReplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => retryDataReplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: Replication.RetryDataReplicationError,
      },
      options,
    );
  }

  /**
   * Update Replication Configuration
   *
   * @remarks
   * Allows you to update multiple ReplicationConfigurations by Source Server ID.
   *
   * @returns Success
   *
   * @throws {@link Replication.UpdateReplicationConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateReplicationConfiguration(
    request: Replication.UpdateReplicationConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ReplicationConfiguration, Replication.UpdateReplicationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateReplicationConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateReplicationConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: replicationConfigurationSchema },
        errorFactory: Replication.UpdateReplicationConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Replication Configuration Template
   *
   * @remarks
   * Updates a ReplicationConfigurationTemplate by ID.
   *
   * @returns Success
   *
   * @throws {@link Replication.UpdateReplicationConfigurationTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateReplicationConfigurationTemplate(
    request: Replication.UpdateReplicationConfigurationTemplateRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ReplicationConfigurationTemplate, Replication.UpdateReplicationConfigurationTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateReplicationConfigurationTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateReplicationConfigurationTemplateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: replicationConfigurationTemplateSchema },
        errorFactory: Replication.UpdateReplicationConfigurationTemplateError,
      },
      options,
    );
  }
}

export namespace Replication {
  export type CreateReplicationConfigurationTemplateRequestParams = {
    body?: CreateReplicationConfigurationTemplateRequest;
  };

  export class CreateReplicationConfigurationTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateReplicationConfigurationTemplateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type DeleteReplicationConfigurationTemplateRequestParams = {
    body?: DeleteReplicationConfigurationTemplateRequest;
  };

  export class DeleteReplicationConfigurationTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReplicationConfigurationTemplateError> = [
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

  export type DescribeReplicationConfigurationTemplatesRequestParams = {
    body?: DescribeReplicationConfigurationTemplatesRequest;
  };

  export class DescribeReplicationConfigurationTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationConfigurationTemplatesError> = [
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

  export type GetReplicationConfigurationRequestParams = {
    body?: GetReplicationConfigurationRequest;
  };

  export class GetReplicationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReplicationConfigurationError> = [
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

  export type RetryDataReplicationRequestParams = {
    body?: RetryDataReplicationRequest;
  };

  export class RetryDataReplicationError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetryDataReplicationError> = [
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

  export type UpdateReplicationConfigurationRequestParams = {
    body?: UpdateReplicationConfigurationRequest;
  };

  export class UpdateReplicationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateReplicationConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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

  export type UpdateReplicationConfigurationTemplateRequestParams = {
    body?: UpdateReplicationConfigurationTemplateRequest;
  };

  export class UpdateReplicationConfigurationTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateReplicationConfigurationTemplateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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
