import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { archiveWaveRequestSchema, type ArchiveWaveRequest } from "../models/archive-wave-request.js";
import {
  changeServerLifeCycleStateRequestSchema,
  type ChangeServerLifeCycleStateRequest,
} from "../models/change-server-life-cycle-state-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { connectorSchema, type Connector } from "../models/connector.js";
import {
  createConnectorRequestSchema,
  type CreateConnectorRequest,
} from "../models/create-connector-request.js";
import {
  deleteConnectorRequestSchema,
  type DeleteConnectorRequest,
} from "../models/delete-connector-request.js";
import { deleteJobRequestSchema, type DeleteJobRequest } from "../models/delete-job-request.js";
import {
  deleteVcenterClientRequestSchema,
  type DeleteVcenterClientRequest,
} from "../models/delete-vcenter-client-request.js";
import {
  disassociateApplicationsRequestSchema,
  type DisassociateApplicationsRequest,
} from "../models/disassociate-applications-request.js";
import {
  listConnectorsRequestSchema,
  type ListConnectorsRequest,
} from "../models/list-connectors-request.js";
import {
  listConnectorsResponseSchema,
  type ListConnectorsResponse,
} from "../models/list-connectors-response.js";
import { listExportsRequestSchema, type ListExportsRequest } from "../models/list-exports-request.js";
import { listExportsResponseSchema, type ListExportsResponse } from "../models/list-exports-response.js";
import {
  listImportErrorsRequestSchema,
  type ListImportErrorsRequest,
} from "../models/list-import-errors-request.js";
import {
  listImportErrorsResponseSchema,
  type ListImportErrorsResponse,
} from "../models/list-import-errors-response.js";
import { listImportsRequestSchema, type ListImportsRequest } from "../models/list-imports-request.js";
import { listImportsResponseSchema, type ListImportsResponse } from "../models/list-imports-response.js";
import {
  listManagedAccountsRequestSchema,
  type ListManagedAccountsRequest,
} from "../models/list-managed-accounts-request.js";
import {
  listManagedAccountsResponseSchema,
  type ListManagedAccountsResponse,
} from "../models/list-managed-accounts-response.js";
import {
  pauseReplicationRequestSchema,
  type PauseReplicationRequest,
} from "../models/pause-replication-request.js";
import {
  putSourceServerActionRequestSchema,
  type PutSourceServerActionRequest,
} from "../models/put-source-server-action-request.js";
import {
  putTemplateActionRequestSchema,
  type PutTemplateActionRequest,
} from "../models/put-template-action-request.js";
import {
  removeSourceServerActionRequestSchema,
  type RemoveSourceServerActionRequest,
} from "../models/remove-source-server-action-request.js";
import {
  removeTemplateActionRequestSchema,
  type RemoveTemplateActionRequest,
} from "../models/remove-template-action-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  resumeReplicationRequestSchema,
  type ResumeReplicationRequest,
} from "../models/resume-replication-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  sourceServerActionDocumentSchema,
  type SourceServerActionDocument,
} from "../models/source-server-action-document.js";
import { sourceServerSchema, type SourceServer } from "../models/source-server.js";
import { startExportRequestSchema, type StartExportRequest } from "../models/start-export-request.js";
import { startExportResponseSchema, type StartExportResponse } from "../models/start-export-response.js";
import { startImportRequestSchema, type StartImportRequest } from "../models/start-import-request.js";
import { startImportResponseSchema, type StartImportResponse } from "../models/start-import-response.js";
import {
  startReplicationRequestSchema,
  type StartReplicationRequest,
} from "../models/start-replication-request.js";
import {
  stopReplicationRequestSchema,
  type StopReplicationRequest,
} from "../models/stop-replication-request.js";
import {
  templateActionDocumentSchema,
  type TemplateActionDocument,
} from "../models/template-action-document.js";
import { unarchiveWaveRequestSchema, type UnarchiveWaveRequest } from "../models/unarchive-wave-request.js";
import {
  uninitializedAccountExceptionSchema,
  type UninitializedAccountException,
} from "../models/uninitialized-account-exception.js";
import {
  updateConnectorRequestSchema,
  type UpdateConnectorRequest,
} from "../models/update-connector-request.js";
import {
  updateSourceServerReplicationTypeRequestSchema,
  type UpdateSourceServerReplicationTypeRequest,
} from "../models/update-source-server-replication-type-request.js";
import {
  updateSourceServerRequestSchema,
  type UpdateSourceServerRequest,
} from "../models/update-source-server-request.js";
import { waveSchema, type Wave } from "../models/wave.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Archive Wave
   *
   * @remarks
   * Archive wave.
   *
   * @returns Success
   *
   * @throws {@link Operations.ArchiveWaveError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  archiveWave(
    request: Operations.ArchiveWaveRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Wave, Operations.ArchiveWaveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ArchiveWave"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => archiveWaveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: waveSchema },
        errorFactory: Operations.ArchiveWaveError,
      },
      options,
    );
  }

  /**
   * Change Server Life Cycle State
   *
   * @remarks
   * Allows the user to set the SourceServer.LifeCycle.state property for specific Source Server IDs
   * to one of the following: READY_FOR_TEST or READY_FOR_CUTOVER. This command only works if the
   * Source Server is already launchable (dataReplicationInfo.lagDuration is not null.)
   *
   * @returns Success
   *
   * @throws {@link Operations.ChangeServerLifeCycleStateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  changeServerLifeCycleState(
    request: Operations.ChangeServerLifeCycleStateRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, Operations.ChangeServerLifeCycleStateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ChangeServerLifeCycleState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => changeServerLifeCycleStateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: Operations.ChangeServerLifeCycleStateError,
      },
      options,
    );
  }

  /**
   * Create Connector
   *
   * @remarks
   * Create Connector.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateConnectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createConnector(
    request: Operations.CreateConnectorRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Connector, Operations.CreateConnectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/CreateConnector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createConnectorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: connectorSchema },
        errorFactory: Operations.CreateConnectorError,
      },
      options,
    );
  }

  /**
   * Delete Connector
   *
   * @remarks
   * Delete Connector.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteConnectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteConnector(
    request: Operations.DeleteConnectorRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteConnectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeleteConnector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteConnectorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteConnectorError,
      },
      options,
    );
  }

  /**
   * Delete Job
   *
   * @remarks
   * Deletes a single Job by ID.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteJob(
    request: Operations.DeleteJobRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeleteJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => deleteJobRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteJobError,
      },
      options,
    );
  }

  /**
   * Delete Vcenter Client
   *
   * @remarks
   * Deletes a given vCenter client by ID.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteVcenterClientError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteVcenterClient(
    request: Operations.DeleteVcenterClientRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteVcenterClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeleteVcenterClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteVcenterClientRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteVcenterClientError,
      },
      options,
    );
  }

  /**
   * Disassociate Applications
   *
   * @remarks
   * Disassociate applications from wave.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateApplicationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  disassociateApplications(
    request: Operations.DisassociateApplicationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DisassociateApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DisassociateApplications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disassociateApplicationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DisassociateApplicationsError,
      },
      options,
    );
  }

  /**
   * List Connectors
   *
   * @remarks
   * List Connectors.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListConnectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listConnectors(
    request: Operations.ListConnectorsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListConnectorsResponse, Operations.ListConnectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListConnectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listConnectorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listConnectorsResponseSchema },
        errorFactory: Operations.ListConnectorsError,
      },
      options,
    );
  }

  /**
   * List Exports
   *
   * @remarks
   * List exports.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListExportsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listExports(
    request: Operations.ListExportsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListExportsResponse, Operations.ListExportsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListExports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listExportsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listExportsResponseSchema },
        errorFactory: Operations.ListExportsError,
      },
      options,
    );
  }

  /**
   * List Import Errors
   *
   * @remarks
   * List import errors.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListImportErrorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listImportErrors(
    request: Operations.ListImportErrorsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListImportErrorsResponse, Operations.ListImportErrorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListImportErrors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listImportErrorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listImportErrorsResponseSchema },
        errorFactory: Operations.ListImportErrorsError,
      },
      options,
    );
  }

  /**
   * List Imports
   *
   * @remarks
   * List imports.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListImportsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listImports(
    request: Operations.ListImportsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListImportsResponse, Operations.ListImportsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListImports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listImportsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listImportsResponseSchema },
        errorFactory: Operations.ListImportsError,
      },
      options,
    );
  }

  /**
   * List Managed Accounts
   *
   * @remarks
   * List Managed Accounts.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListManagedAccountsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listManagedAccounts(
    request: Operations.ListManagedAccountsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListManagedAccountsResponse, Operations.ListManagedAccountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListManagedAccounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listManagedAccountsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listManagedAccountsResponseSchema },
        errorFactory: Operations.ListManagedAccountsError,
      },
      options,
    );
  }

  /**
   * Pause Replication
   *
   * @remarks
   * Pause Replication.
   *
   * @returns Success
   *
   * @throws {@link Operations.PauseReplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  pauseReplication(
    request: Operations.PauseReplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, Operations.PauseReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/PauseReplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => pauseReplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: Operations.PauseReplicationError,
      },
      options,
    );
  }

  /**
   * Put Source Server Action
   *
   * @remarks
   * Put source server post migration custom action.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutSourceServerActionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  putSourceServerAction(
    request: Operations.PutSourceServerActionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServerActionDocument, Operations.PutSourceServerActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/PutSourceServerAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => putSourceServerActionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerActionDocumentSchema },
        errorFactory: Operations.PutSourceServerActionError,
      },
      options,
    );
  }

  /**
   * Put Template Action
   *
   * @remarks
   * Put template post migration custom action.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutTemplateActionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  putTemplateAction(
    request: Operations.PutTemplateActionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<TemplateActionDocument, Operations.PutTemplateActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/PutTemplateAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => putTemplateActionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: templateActionDocumentSchema },
        errorFactory: Operations.PutTemplateActionError,
      },
      options,
    );
  }

  /**
   * Remove Source Server Action
   *
   * @remarks
   * Remove source server post migration custom action.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveSourceServerActionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  removeSourceServerAction(
    request: Operations.RemoveSourceServerActionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.RemoveSourceServerActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/RemoveSourceServerAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => removeSourceServerActionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.RemoveSourceServerActionError,
      },
      options,
    );
  }

  /**
   * Remove Template Action
   *
   * @remarks
   * Remove template post migration custom action.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveTemplateActionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  removeTemplateAction(
    request: Operations.RemoveTemplateActionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.RemoveTemplateActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/RemoveTemplateAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => removeTemplateActionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.RemoveTemplateActionError,
      },
      options,
    );
  }

  /**
   * Resume Replication
   *
   * @remarks
   * Resume Replication.
   *
   * @returns Success
   *
   * @throws {@link Operations.ResumeReplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  resumeReplication(
    request: Operations.ResumeReplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, Operations.ResumeReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ResumeReplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resumeReplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: Operations.ResumeReplicationError,
      },
      options,
    );
  }

  /**
   * Start Export
   *
   * @remarks
   * Start export.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartExportError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startExport(
    request: Operations.StartExportRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<StartExportResponse, Operations.StartExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/StartExport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => startExportRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startExportResponseSchema },
        errorFactory: Operations.StartExportError,
      },
      options,
    );
  }

  /**
   * Start Import
   *
   * @remarks
   * Start import.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartImportError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startImport(
    request: Operations.StartImportRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<StartImportResponse, Operations.StartImportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/StartImport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => startImportRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startImportResponseSchema },
        errorFactory: Operations.StartImportError,
      },
      options,
    );
  }

  /**
   * Start Replication
   *
   * @remarks
   * Start replication for source server irrespective of its replication type.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartReplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startReplication(
    request: Operations.StartReplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, Operations.StartReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/StartReplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => startReplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: Operations.StartReplicationError,
      },
      options,
    );
  }

  /**
   * Stop Replication
   *
   * @remarks
   * Stop Replication.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopReplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  stopReplication(
    request: Operations.StopReplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, Operations.StopReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/StopReplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => stopReplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: Operations.StopReplicationError,
      },
      options,
    );
  }

  /**
   * Unarchive Wave
   *
   * @remarks
   * Unarchive wave.
   *
   * @returns Success
   *
   * @throws {@link Operations.UnarchiveWaveError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  unarchiveWave(
    request: Operations.UnarchiveWaveRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Wave, Operations.UnarchiveWaveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UnarchiveWave"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => unarchiveWaveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: waveSchema },
        errorFactory: Operations.UnarchiveWaveError,
      },
      options,
    );
  }

  /**
   * Update Connector
   *
   * @remarks
   * Update Connector.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateConnectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateConnector(
    request: Operations.UpdateConnectorRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Connector, Operations.UpdateConnectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateConnector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateConnectorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: connectorSchema },
        errorFactory: Operations.UpdateConnectorError,
      },
      options,
    );
  }

  /**
   * Update Source Server
   *
   * @remarks
   * Update Source Server.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateSourceServerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateSourceServer(
    request: Operations.UpdateSourceServerRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, Operations.UpdateSourceServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateSourceServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateSourceServerRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: Operations.UpdateSourceServerError,
      },
      options,
    );
  }

  /**
   * Update Source Server Replication Type
   *
   * @remarks
   * Allows you to change between the AGENT_BASED replication type and the SNAPSHOT_SHIPPING
   * replication type. SNAPSHOT_SHIPPING should be used for agentless replication.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateSourceServerReplicationTypeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateSourceServerReplicationType(
    request: Operations.UpdateSourceServerReplicationTypeRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SourceServer, Operations.UpdateSourceServerReplicationTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateSourceServerReplicationType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateSourceServerReplicationTypeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sourceServerSchema },
        errorFactory: Operations.UpdateSourceServerReplicationTypeError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ArchiveWaveRequestParams = {
    body?: ArchiveWaveRequest;
  };

  export class ArchiveWaveError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArchiveWaveError> = [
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

  export type ChangeServerLifeCycleStateRequestParams = {
    body?: ChangeServerLifeCycleStateRequest;
  };

  export class ChangeServerLifeCycleStateError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ChangeServerLifeCycleStateError> = [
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

  export type CreateConnectorRequestParams = {
    body?: CreateConnectorRequest;
  };

  export class CreateConnectorError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConnectorError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type DeleteConnectorRequestParams = {
    body?: DeleteConnectorRequest;
  };

  export class DeleteConnectorError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectorError> = [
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

  export type DeleteJobRequestParams = {
    body?: DeleteJobRequest;
  };

  export class DeleteJobError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteJobError> = [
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

  export type DeleteVcenterClientRequestParams = {
    body?: DeleteVcenterClientRequest;
  };

  export class DeleteVcenterClientError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVcenterClientError> = [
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

  export type DisassociateApplicationsRequestParams = {
    body?: DisassociateApplicationsRequest;
  };

  export class DisassociateApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateApplicationsError> = [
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

  export type ListConnectorsRequestParams = {
    body?: ListConnectorsRequest;
  };

  export class ListConnectorsError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectorsError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type ListExportsRequestParams = {
    body?: ListExportsRequest;
  };

  export class ListExportsError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExportsError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type ListImportErrorsRequestParams = {
    body?: ListImportErrorsRequest;
  };

  export class ListImportErrorsError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListImportErrorsError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type ListImportsRequestParams = {
    body?: ListImportsRequest;
  };

  export class ListImportsError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListImportsError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type ListManagedAccountsRequestParams = {
    body?: ListManagedAccountsRequest;
  };

  export class ListManagedAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListManagedAccountsError> = [
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type PauseReplicationRequestParams = {
    body?: PauseReplicationRequest;
  };

  export class PauseReplicationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PauseReplicationError> = [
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

  export type PutSourceServerActionRequestParams = {
    body?: PutSourceServerActionRequest;
  };

  export class PutSourceServerActionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutSourceServerActionError> = [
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

  export type PutTemplateActionRequestParams = {
    body?: PutTemplateActionRequest;
  };

  export class PutTemplateActionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutTemplateActionError> = [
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

  export type RemoveSourceServerActionRequestParams = {
    body?: RemoveSourceServerActionRequest;
  };

  export class RemoveSourceServerActionError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveSourceServerActionError> = [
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

  export type RemoveTemplateActionRequestParams = {
    body?: RemoveTemplateActionRequest;
  };

  export class RemoveTemplateActionError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTemplateActionError> = [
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

  export type ResumeReplicationRequestParams = {
    body?: ResumeReplicationRequest;
  };

  export class ResumeReplicationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResumeReplicationError> = [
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

  export type StartExportRequestParams = {
    body?: StartExportRequest;
  };

  export class StartExportError extends ApiError {
    declare readonly payload:
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartExportError> = [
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

  export type StartImportRequestParams = {
    body?: StartImportRequest;
  };

  export class StartImportError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartImportError> = [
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

  export type StartReplicationRequestParams = {
    body?: StartReplicationRequest;
  };

  export class StartReplicationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartReplicationError> = [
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

  export type StopReplicationRequestParams = {
    body?: StopReplicationRequest;
  };

  export class StopReplicationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopReplicationError> = [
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

  export type UnarchiveWaveRequestParams = {
    body?: UnarchiveWaveRequest;
  };

  export class UnarchiveWaveError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnarchiveWaveError> = [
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

  export type UpdateConnectorRequestParams = {
    body?: UpdateConnectorRequest;
  };

  export class UpdateConnectorError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConnectorError> = [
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

  export type UpdateSourceServerRequestParams = {
    body?: UpdateSourceServerRequest;
  };

  export class UpdateSourceServerError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSourceServerError> = [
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

  export type UpdateSourceServerReplicationTypeRequestParams = {
    body?: UpdateSourceServerReplicationTypeRequest;
  };

  export class UpdateSourceServerReplicationTypeError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSourceServerReplicationTypeError> = [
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
