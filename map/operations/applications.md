<!-- Generated file — do not edit; regenerated with the SDK. -->

# Applications — operations

Accessor: `client.applications` · Source: `src/resources/applications.ts` · 8 operations · Request and error types: namespace `Applications`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### archiveApplication

- **Signature**: `archiveApplication(request?: Applications.ArchiveApplicationRequestParams, options?: RequestOptions): ApiPromise<Application, Applications.ArchiveApplicationError>`
- **Wire**: `POST /ArchiveApplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Application`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Applications.ArchiveApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ArchiveApplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ArchiveApplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ArchiveApplicationRequest` | `archiveApplicationRequestSchema` | `src/models/archive-application-request.ts` |
| `Application` | `applicationSchema` | `src/models/application.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### associateSourceServers

- **Signature**: `associateSourceServers(request?: Applications.AssociateSourceServersRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.AssociateSourceServersError>`
- **Wire**: `POST /AssociateSourceServers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Applications.AssociateSourceServersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.AssociateSourceServersRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AssociateSourceServersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssociateSourceServersRequest` | `associateSourceServersRequestSchema` | `src/models/associate-source-servers-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### createApplication

- **Signature**: `createApplication(request?: Applications.CreateApplicationRequestParams, options?: RequestOptions): ApiPromise<Application, Applications.CreateApplicationError>`
- **Wire**: `POST /CreateApplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Application`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Applications.CreateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.CreateApplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateApplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateApplicationRequest` | `createApplicationRequestSchema` | `src/models/create-application-request.ts` |
| `Application` | `applicationSchema` | `src/models/application.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### deleteApplication

- **Signature**: `deleteApplication(request?: Applications.DeleteApplicationRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.DeleteApplicationError>`
- **Wire**: `POST /DeleteApplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Applications.DeleteApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.DeleteApplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteApplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteApplicationRequest` | `deleteApplicationRequestSchema` | `src/models/delete-application-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### disassociateSourceServers

- **Signature**: `disassociateSourceServers(request?: Applications.DisassociateSourceServersRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.DisassociateSourceServersError>`
- **Wire**: `POST /DisassociateSourceServers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Applications.DisassociateSourceServersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.DisassociateSourceServersRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisassociateSourceServersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateSourceServersRequest` | `disassociateSourceServersRequestSchema` | `src/models/disassociate-source-servers-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### listApplications

- **Signature**: `listApplications(request?: Applications.ListApplicationsRequestParams, options?: RequestOptions): ApiPromise<ListApplicationsResponse, Applications.ListApplicationsError>`
- **Wire**: `POST /ListApplications`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListApplicationsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Applications.ListApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListApplicationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListApplicationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListApplicationsRequest` | `listApplicationsRequestSchema` | `src/models/list-applications-request.ts` |
| `ListApplicationsResponse` | `listApplicationsResponseSchema` | `src/models/list-applications-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### unarchiveApplication

- **Signature**: `unarchiveApplication(request?: Applications.UnarchiveApplicationRequestParams, options?: RequestOptions): ApiPromise<Application, Applications.UnarchiveApplicationError>`
- **Wire**: `POST /UnarchiveApplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Application`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Applications.UnarchiveApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.UnarchiveApplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UnarchiveApplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UnarchiveApplicationRequest` | `unarchiveApplicationRequestSchema` | `src/models/unarchive-application-request.ts` |
| `Application` | `applicationSchema` | `src/models/application.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### updateApplication

- **Signature**: `updateApplication(request?: Applications.UpdateApplicationRequestParams, options?: RequestOptions): ApiPromise<Application, Applications.UpdateApplicationError>`
- **Wire**: `POST /UpdateApplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Application`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Applications.UpdateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.UpdateApplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateApplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateApplicationRequest` | `updateApplicationRequestSchema` | `src/models/update-application-request.ts` |
| `Application` | `applicationSchema` | `src/models/application.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

