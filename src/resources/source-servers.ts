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
  deleteSourceServerRequestSchema,
  type DeleteSourceServerRequest,
} from "../models/delete-source-server-request.js";
import {
  describeSourceServersRequestSchema,
  type DescribeSourceServersRequest,
} from "../models/describe-source-servers-request.js";
import {
  describeSourceServersResponseSchema,
  type DescribeSourceServersResponse,
} from "../models/describe-source-servers-response.js";
import {
  disconnectFromServiceRequestSchema,
  type DisconnectFromServiceRequest,
} from "../models/disconnect-from-service-request.js";
import {
  markAsArchivedRequestSchema,
  type MarkAsArchivedRequest,
} from "../models/mark-as-archived-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { sourceServerSchema, type SourceServer } from "../models/source-server.js";
import {
  uninitializedAccountExceptionSchema,
  type UninitializedAccountException,
} from "../models/uninitialized-account-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class SourceServers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Source Server
   *
   * @remarks
   * Deletes a single source server by ID.
   *
   * @returns Success
   *
   * @throws {@link SourceServers.DeleteSourceServerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteSourceServer(
    request: SourceServers.DeleteSourceServerRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SourceServers.DeleteSourceServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeleteSourceServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteSourceServerRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SourceServers.DeleteSourceServerError,
      },
      options,
    );
  }

  /**
   * Describe Source Servers
   *
   * @remarks
   * Retrieves all SourceServers or multiple SourceServers by ID.
   *
   * @returns Success
   *
   * @throws {@link SourceServers.DescribeSourceServersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeSourceServers(
    request: SourceServers.DescribeSourceServersRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeSourceServersResponse, SourceServers.DescribeSourceServersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DescribeSourceServers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeSourceServersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeSourceServersResponseSchema },
        errorFactory: SourceServers.DescribeSourceServersError,
      },
      options,
    );
  }

  /**
   * Disconnect From Service
   *
   * @remarks
   * Disconnects specific Source Servers from Application Migration Service. Data replication is
   * stopped immediately. All AWS resources created by Application Migration Service for enabling
   * the replication of these source servers will be terminated / deleted within 90 minutes.
   * Launched Test or Cutover instances will NOT be terminated. If the agent on the source server
   * has not been prevented from communicating with Application Migration Service, then it will
   * receive a command to uninstall itself (within approximately 10 minutes). The following
   * properties of the SourceServer will be changed immediately:
   * dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes
   * property for each of dataReplicationInfo.replicatedDisks will be set to zero;
   * dataReplicationInfo.lagDuration and dataReplicationInfo.etaDateTime will be nullified.
   *
   * @returns Success
   *
   * @throws {@link SourceServers.DisconnectFromServiceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  disconnectFromService(
    request: SourceServers.DisconnectFromServiceRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, SourceServers.DisconnectFromServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DisconnectFromService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disconnectFromServiceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: SourceServers.DisconnectFromServiceError,
      },
      options,
    );
  }

  /**
   * Initialize Service
   *
   * @remarks
   * Initialize Application Migration Service.
   *
   * @returns Success
   *
   * @throws {@link SourceServers.InitializeServiceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  initializeService(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SourceServers.InitializeServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/InitializeService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SourceServers.InitializeServiceError,
      },
      options,
    );
  }

  /**
   * Mark As Archived
   *
   * @remarks
   * Archives specific Source Servers by setting the SourceServer.isArchived property to true for
   * specified SourceServers by ID. This command only works for SourceServers with a lifecycle state
   * that equals DISCONNECTED or CUTOVER.
   *
   * @returns Success
   *
   * @throws {@link SourceServers.MarkAsArchivedError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  markAsArchived(
    request: SourceServers.MarkAsArchivedRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, SourceServers.MarkAsArchivedError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/MarkAsArchived"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => markAsArchivedRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: SourceServers.MarkAsArchivedError,
      },
      options,
    );
  }
}

export namespace SourceServers {
  export type DeleteSourceServerRequestParams = {
    body?: DeleteSourceServerRequest;
  };

  export class DeleteSourceServerError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSourceServerError> = [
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

  export type DescribeSourceServersRequestParams = {
    body?: DescribeSourceServersRequest;
  };

  export class DescribeSourceServersError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSourceServersError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type DisconnectFromServiceRequestParams = {
    body?: DisconnectFromServiceRequest;
  };

  export class DisconnectFromServiceError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisconnectFromServiceError> = [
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

  export class InitializeServiceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InitializeServiceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type MarkAsArchivedRequestParams = {
    body?: MarkAsArchivedRequest;
  };

  export class MarkAsArchivedError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<MarkAsArchivedError> = [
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
