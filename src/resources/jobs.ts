import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  describeJobLogItemsRequestSchema,
  type DescribeJobLogItemsRequest,
} from "../models/describe-job-log-items-request.js";
import {
  describeJobLogItemsResponseSchema,
  type DescribeJobLogItemsResponse,
} from "../models/describe-job-log-items-response.js";
import { describeJobsRequestSchema, type DescribeJobsRequest } from "../models/describe-jobs-request.js";
import { describeJobsResponseSchema, type DescribeJobsResponse } from "../models/describe-jobs-response.js";
import {
  finalizeCutoverRequestSchema,
  type FinalizeCutoverRequest,
} from "../models/finalize-cutover-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { sourceServerSchema, type SourceServer } from "../models/source-server.js";
import { startCutoverRequestSchema, type StartCutoverRequest } from "../models/start-cutover-request.js";
import { startCutoverResponseSchema, type StartCutoverResponse } from "../models/start-cutover-response.js";
import { startTestRequestSchema, type StartTestRequest } from "../models/start-test-request.js";
import { startTestResponseSchema, type StartTestResponse } from "../models/start-test-response.js";
import {
  terminateTargetInstancesRequestSchema,
  type TerminateTargetInstancesRequest,
} from "../models/terminate-target-instances-request.js";
import {
  terminateTargetInstancesResponseSchema,
  type TerminateTargetInstancesResponse,
} from "../models/terminate-target-instances-response.js";
import {
  uninitializedAccountExceptionSchema,
  type UninitializedAccountException,
} from "../models/uninitialized-account-exception.js";
import type { Servers } from "../servers.js";

export class Jobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Job Log Items
   *
   * @remarks
   * Retrieves detailed job log items with paging.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DescribeJobLogItemsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeJobLogItems(
    request: Jobs.DescribeJobLogItemsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeJobLogItemsResponse, Jobs.DescribeJobLogItemsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DescribeJobLogItems"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeJobLogItemsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeJobLogItemsResponseSchema },
        errorFactory: Jobs.DescribeJobLogItemsError,
      },
      options,
    );
  }

  /**
   * Describe Jobs
   *
   * @remarks
   * Returns a list of Jobs. Use the jobIDs and fromDate and toDate filters to limit which jobs are
   * returned. The response is sorted by creationDateTime - latest date first. Jobs are normally
   * created by the StartTest, StartCutover, and TerminateTargetInstances APIs. Jobs are also
   * created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to
   * *Support* and only used in response to relevant support tickets.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DescribeJobsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeJobs(
    request: Jobs.DescribeJobsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeJobsResponse, Jobs.DescribeJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DescribeJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeJobsResponseSchema },
        errorFactory: Jobs.DescribeJobsError,
      },
      options,
    );
  }

  /**
   * Finalize Cutover
   *
   * @remarks
   * Finalizes the cutover immediately for specific Source Servers. All AWS resources created by
   * Application Migration Service for enabling the replication of these source servers will be
   * terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be
   * terminated. The AWS Replication Agent will receive a command to uninstall itself (within 10
   * minutes). The following properties of the SourceServer will be changed immediately:
   * dataReplicationInfo.dataReplicationState will be changed to DISCONNECTED; The
   * SourceServer.lifeCycle.state will be changed to CUTOVER; The totalStorageBytes property for
   * each of dataReplicationInfo.replicatedDisks will be set to zero;
   * dataReplicationInfo.lagDuration and dataReplicationInfo.etaDateTime will be nullified.
   *
   * @returns Success
   *
   * @throws {@link Jobs.FinalizeCutoverError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  finalizeCutover(
    request: Jobs.FinalizeCutoverRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, Jobs.FinalizeCutoverError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/FinalizeCutover"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => finalizeCutoverRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: Jobs.FinalizeCutoverError,
      },
      options,
    );
  }

  /**
   * Start Cutover
   *
   * @remarks
   * Launches a Cutover Instance for specific Source Servers. This command starts a LAUNCH job whose
   * initiatedBy property is StartCutover and changes the SourceServer.lifeCycle.state property to
   * CUTTING_OVER.
   *
   * @returns Success
   *
   * @throws {@link Jobs.StartCutoverError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startCutover(
    request: Jobs.StartCutoverRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<StartCutoverResponse, Jobs.StartCutoverError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/StartCutover"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => startCutoverRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startCutoverResponseSchema },
        errorFactory: Jobs.StartCutoverError,
      },
      options,
    );
  }

  /**
   * Start Test
   *
   * @remarks
   * Launches a Test Instance for specific Source Servers. This command starts a LAUNCH job whose
   * initiatedBy property is StartTest and changes the SourceServer.lifeCycle.state property to
   * TESTING.
   *
   * @returns Success
   *
   * @throws {@link Jobs.StartTestError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startTest(
    request: Jobs.StartTestRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<StartTestResponse, Jobs.StartTestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/StartTest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => startTestRequestSchema)) },
      },
      {
        success: { kind: "json", schema: startTestResponseSchema },
        errorFactory: Jobs.StartTestError,
      },
      options,
    );
  }

  /**
   * Terminate Target Instances
   *
   * @remarks
   * Starts a job that terminates specific launched EC2 Test and Cutover instances. This command
   * will not work for any Source Server with a lifecycle.state of TESTING, CUTTING_OVER, or
   * CUTOVER.
   *
   * @returns Success
   *
   * @throws {@link Jobs.TerminateTargetInstancesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  terminateTargetInstances(
    request: Jobs.TerminateTargetInstancesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<TerminateTargetInstancesResponse, Jobs.TerminateTargetInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/TerminateTargetInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => terminateTargetInstancesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: terminateTargetInstancesResponseSchema },
        errorFactory: Jobs.TerminateTargetInstancesError,
      },
      options,
    );
  }
}

export namespace Jobs {
  export type DescribeJobLogItemsRequestParams = {
    body?: DescribeJobLogItemsRequest;
  };

  export class DescribeJobLogItemsError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobLogItemsError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type DescribeJobsRequestParams = {
    body?: DescribeJobsRequest;
  };

  export class DescribeJobsError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobsError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type FinalizeCutoverRequestParams = {
    body?: FinalizeCutoverRequest;
  };

  export class FinalizeCutoverError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<FinalizeCutoverError> = [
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

  export type StartCutoverRequestParams = {
    body?: StartCutoverRequest;
  };

  export class StartCutoverError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartCutoverError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type StartTestRequestParams = {
    body?: StartTestRequest;
  };

  export class StartTestError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartTestError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type TerminateTargetInstancesRequestParams = {
    body?: TerminateTargetInstancesRequest;
  };

  export class TerminateTargetInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TerminateTargetInstancesError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }
}
