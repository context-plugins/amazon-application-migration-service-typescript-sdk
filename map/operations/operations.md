<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 26 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### archiveWave

- **Signature**: `archiveWave(request?: Operations.ArchiveWaveRequestParams, options?: RequestOptions): ApiPromise<Wave, Operations.ArchiveWaveError>`
- **Wire**: `POST /ArchiveWave`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Wave`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.ArchiveWaveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ArchiveWaveRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ArchiveWaveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ArchiveWaveRequest` | `archiveWaveRequestSchema` | `src/models/archive-wave-request.ts` |
| `Wave` | `waveSchema` | `src/models/wave.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### changeServerLifeCycleState

- **Signature**: `changeServerLifeCycleState(request?: Operations.ChangeServerLifeCycleStateRequestParams, options?: RequestOptions): ApiPromise<SourceServer, Operations.ChangeServerLifeCycleStateError>`
- **Wire**: `POST /ChangeServerLifeCycleState`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.ChangeServerLifeCycleStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ChangeServerLifeCycleStateRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ChangeServerLifeCycleStateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChangeServerLifeCycleStateRequest` | `changeServerLifeCycleStateRequestSchema` | `src/models/change-server-life-cycle-state-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### createConnector

- **Signature**: `createConnector(request?: Operations.CreateConnectorRequestParams, options?: RequestOptions): ApiPromise<Connector, Operations.CreateConnectorError>`
- **Wire**: `POST /CreateConnector`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Connector`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.CreateConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateConnectorRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateConnectorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateConnectorRequest` | `createConnectorRequestSchema` | `src/models/create-connector-request.ts` |
| `Connector` | `connectorSchema` | `src/models/connector.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### deleteConnector

- **Signature**: `deleteConnector(request?: Operations.DeleteConnectorRequestParams, options?: RequestOptions): ApiPromise<string, Operations.DeleteConnectorError>`
- **Wire**: `POST /DeleteConnector`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.DeleteConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteConnectorRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteConnectorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConnectorRequest` | `deleteConnectorRequestSchema` | `src/models/delete-connector-request.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### deleteJob

- **Signature**: `deleteJob(request?: Operations.DeleteJobRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteJobError>`
- **Wire**: `POST /DeleteJob`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.DeleteJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteJobRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteJobRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteJobRequest` | `deleteJobRequestSchema` | `src/models/delete-job-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### deleteVcenterClient

- **Signature**: `deleteVcenterClient(request?: Operations.DeleteVcenterClientRequestParams, options?: RequestOptions): ApiPromise<string, Operations.DeleteVcenterClientError>`
- **Wire**: `POST /DeleteVcenterClient`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.DeleteVcenterClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteVcenterClientRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteVcenterClientRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteVcenterClientRequest` | `deleteVcenterClientRequestSchema` | `src/models/delete-vcenter-client-request.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### disassociateApplications

- **Signature**: `disassociateApplications(request?: Operations.DisassociateApplicationsRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DisassociateApplicationsError>`
- **Wire**: `POST /DisassociateApplications`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.DisassociateApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateApplicationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisassociateApplicationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateApplicationsRequest` | `disassociateApplicationsRequestSchema` | `src/models/disassociate-applications-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### listConnectors

- **Signature**: `listConnectors(request?: Operations.ListConnectorsRequestParams, options?: RequestOptions): ApiPromise<ListConnectorsResponse, Operations.ListConnectorsError>`
- **Wire**: `POST /ListConnectors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListConnectorsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.ListConnectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListConnectorsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListConnectorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConnectorsRequest` | `listConnectorsRequestSchema` | `src/models/list-connectors-request.ts` |
| `ListConnectorsResponse` | `listConnectorsResponseSchema` | `src/models/list-connectors-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### listExports

- **Signature**: `listExports(request?: Operations.ListExportsRequestParams, options?: RequestOptions): ApiPromise<ListExportsResponse, Operations.ListExportsError>`
- **Wire**: `POST /ListExports`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListExportsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.ListExportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListExportsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListExportsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListExportsRequest` | `listExportsRequestSchema` | `src/models/list-exports-request.ts` |
| `ListExportsResponse` | `listExportsResponseSchema` | `src/models/list-exports-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### listImportErrors

- **Signature**: `listImportErrors(request?: Operations.ListImportErrorsRequestParams, options?: RequestOptions): ApiPromise<ListImportErrorsResponse, Operations.ListImportErrorsError>`
- **Wire**: `POST /ListImportErrors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListImportErrorsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.ListImportErrorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListImportErrorsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListImportErrorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListImportErrorsRequest` | `listImportErrorsRequestSchema` | `src/models/list-import-errors-request.ts` |
| `ListImportErrorsResponse` | `listImportErrorsResponseSchema` | `src/models/list-import-errors-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### listImports

- **Signature**: `listImports(request?: Operations.ListImportsRequestParams, options?: RequestOptions): ApiPromise<ListImportsResponse, Operations.ListImportsError>`
- **Wire**: `POST /ListImports`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListImportsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.ListImportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListImportsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListImportsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListImportsRequest` | `listImportsRequestSchema` | `src/models/list-imports-request.ts` |
| `ListImportsResponse` | `listImportsResponseSchema` | `src/models/list-imports-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### listManagedAccounts

- **Signature**: `listManagedAccounts(request?: Operations.ListManagedAccountsRequestParams, options?: RequestOptions): ApiPromise<ListManagedAccountsResponse, Operations.ListManagedAccountsError>`
- **Wire**: `POST /ListManagedAccounts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListManagedAccountsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.ListManagedAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListManagedAccountsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListManagedAccountsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListManagedAccountsRequest` | `listManagedAccountsRequestSchema` | `src/models/list-managed-accounts-request.ts` |
| `ListManagedAccountsResponse` | `listManagedAccountsResponseSchema` | `src/models/list-managed-accounts-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### pauseReplication

- **Signature**: `pauseReplication(request?: Operations.PauseReplicationRequestParams, options?: RequestOptions): ApiPromise<SourceServer, Operations.PauseReplicationError>`
- **Wire**: `POST /PauseReplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.PauseReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PauseReplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PauseReplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PauseReplicationRequest` | `pauseReplicationRequestSchema` | `src/models/pause-replication-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### putSourceServerAction

- **Signature**: `putSourceServerAction(request?: Operations.PutSourceServerActionRequestParams, options?: RequestOptions): ApiPromise<SourceServerActionDocument, Operations.PutSourceServerActionError>`
- **Wire**: `POST /PutSourceServerAction`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServerActionDocument`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.PutSourceServerActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutSourceServerActionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PutSourceServerActionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PutSourceServerActionRequest` | `putSourceServerActionRequestSchema` | `src/models/put-source-server-action-request.ts` |
| `SourceServerActionDocument` | `sourceServerActionDocumentSchema` | `src/models/source-server-action-document.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### putTemplateAction

- **Signature**: `putTemplateAction(request?: Operations.PutTemplateActionRequestParams, options?: RequestOptions): ApiPromise<TemplateActionDocument, Operations.PutTemplateActionError>`
- **Wire**: `POST /PutTemplateAction`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TemplateActionDocument`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.PutTemplateActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutTemplateActionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PutTemplateActionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PutTemplateActionRequest` | `putTemplateActionRequestSchema` | `src/models/put-template-action-request.ts` |
| `TemplateActionDocument` | `templateActionDocumentSchema` | `src/models/template-action-document.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### removeSourceServerAction

- **Signature**: `removeSourceServerAction(request?: Operations.RemoveSourceServerActionRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.RemoveSourceServerActionError>`
- **Wire**: `POST /RemoveSourceServerAction`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.RemoveSourceServerActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveSourceServerActionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RemoveSourceServerActionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveSourceServerActionRequest` | `removeSourceServerActionRequestSchema` | `src/models/remove-source-server-action-request.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### removeTemplateAction

- **Signature**: `removeTemplateAction(request?: Operations.RemoveTemplateActionRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.RemoveTemplateActionError>`
- **Wire**: `POST /RemoveTemplateAction`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.RemoveTemplateActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveTemplateActionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RemoveTemplateActionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveTemplateActionRequest` | `removeTemplateActionRequestSchema` | `src/models/remove-template-action-request.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### resumeReplication

- **Signature**: `resumeReplication(request?: Operations.ResumeReplicationRequestParams, options?: RequestOptions): ApiPromise<SourceServer, Operations.ResumeReplicationError>`
- **Wire**: `POST /ResumeReplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.ResumeReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResumeReplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResumeReplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResumeReplicationRequest` | `resumeReplicationRequestSchema` | `src/models/resume-replication-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### startExport

- **Signature**: `startExport(request?: Operations.StartExportRequestParams, options?: RequestOptions): ApiPromise<StartExportResponse, Operations.StartExportError>`
- **Wire**: `POST /StartExport`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartExportResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.StartExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartExportRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartExportRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartExportRequest` | `startExportRequestSchema` | `src/models/start-export-request.ts` |
| `StartExportResponse` | `startExportResponseSchema` | `src/models/start-export-response.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### startImport

- **Signature**: `startImport(request?: Operations.StartImportRequestParams, options?: RequestOptions): ApiPromise<StartImportResponse, Operations.StartImportError>`
- **Wire**: `POST /StartImport`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartImportResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.StartImportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartImportRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartImportRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartImportRequest` | `startImportRequestSchema` | `src/models/start-import-request.ts` |
| `StartImportResponse` | `startImportResponseSchema` | `src/models/start-import-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### startReplication

- **Signature**: `startReplication(request?: Operations.StartReplicationRequestParams, options?: RequestOptions): ApiPromise<SourceServer, Operations.StartReplicationError>`
- **Wire**: `POST /StartReplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.StartReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartReplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartReplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartReplicationRequest` | `startReplicationRequestSchema` | `src/models/start-replication-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### stopReplication

- **Signature**: `stopReplication(request?: Operations.StopReplicationRequestParams, options?: RequestOptions): ApiPromise<SourceServer, Operations.StopReplicationError>`
- **Wire**: `POST /StopReplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.StopReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopReplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StopReplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopReplicationRequest` | `stopReplicationRequestSchema` | `src/models/stop-replication-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### unarchiveWave

- **Signature**: `unarchiveWave(request?: Operations.UnarchiveWaveRequestParams, options?: RequestOptions): ApiPromise<Wave, Operations.UnarchiveWaveError>`
- **Wire**: `POST /UnarchiveWave`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Wave`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.UnarchiveWaveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UnarchiveWaveRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UnarchiveWaveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UnarchiveWaveRequest` | `unarchiveWaveRequestSchema` | `src/models/unarchive-wave-request.ts` |
| `Wave` | `waveSchema` | `src/models/wave.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### updateConnector

- **Signature**: `updateConnector(request?: Operations.UpdateConnectorRequestParams, options?: RequestOptions): ApiPromise<Connector, Operations.UpdateConnectorError>`
- **Wire**: `POST /UpdateConnector`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Connector`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.UpdateConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateConnectorRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateConnectorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateConnectorRequest` | `updateConnectorRequestSchema` | `src/models/update-connector-request.ts` |
| `Connector` | `connectorSchema` | `src/models/connector.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### updateSourceServer

- **Signature**: `updateSourceServer(request?: Operations.UpdateSourceServerRequestParams, options?: RequestOptions): ApiPromise<SourceServer, Operations.UpdateSourceServerError>`
- **Wire**: `POST /UpdateSourceServer`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.UpdateSourceServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateSourceServerRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateSourceServerRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateSourceServerRequest` | `updateSourceServerRequestSchema` | `src/models/update-source-server-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### updateSourceServerReplicationType

- **Signature**: `updateSourceServerReplicationType(request?: Operations.UpdateSourceServerReplicationTypeRequestParams, options?: RequestOptions): ApiPromise<SourceServer, Operations.UpdateSourceServerReplicationTypeError>`
- **Wire**: `POST /UpdateSourceServerReplicationType`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Operations.UpdateSourceServerReplicationTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateSourceServerReplicationTypeRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateSourceServerReplicationTypeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateSourceServerReplicationTypeRequest` | `updateSourceServerReplicationTypeRequestSchema` | `src/models/update-source-server-replication-type-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

