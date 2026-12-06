<!-- Generated file — do not edit; regenerated with the SDK. -->

# SourceServers — operations

Accessor: `client.sourceServers` · Source: `src/resources/source-servers.ts` · 5 operations · Request and error types: namespace `SourceServers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteSourceServer

- **Signature**: `deleteSourceServer(request?: SourceServers.DeleteSourceServerRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, SourceServers.DeleteSourceServerError>`
- **Wire**: `POST /DeleteSourceServer`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `SourceServers.DeleteSourceServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceServers.DeleteSourceServerRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteSourceServerRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSourceServerRequest` | `deleteSourceServerRequestSchema` | `src/models/delete-source-server-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### describeSourceServers

- **Signature**: `describeSourceServers(request?: SourceServers.DescribeSourceServersRequestParams, options?: RequestOptions): ApiPromise<DescribeSourceServersResponse, SourceServers.DescribeSourceServersError>`
- **Wire**: `POST /DescribeSourceServers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeSourceServersResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `SourceServers.DescribeSourceServersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceServers.DescribeSourceServersRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeSourceServersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSourceServersRequest` | `describeSourceServersRequestSchema` | `src/models/describe-source-servers-request.ts` |
| `DescribeSourceServersResponse` | `describeSourceServersResponseSchema` | `src/models/describe-source-servers-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### disconnectFromService

- **Signature**: `disconnectFromService(request?: SourceServers.DisconnectFromServiceRequestParams, options?: RequestOptions): ApiPromise<SourceServer, SourceServers.DisconnectFromServiceError>`
- **Wire**: `POST /DisconnectFromService`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `SourceServers.DisconnectFromServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceServers.DisconnectFromServiceRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisconnectFromServiceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisconnectFromServiceRequest` | `disconnectFromServiceRequestSchema` | `src/models/disconnect-from-service-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### initializeService

- **Signature**: `initializeService(options?: RequestOptions): ApiPromise<Record<string, unknown>, SourceServers.InitializeServiceError>`
- **Wire**: `POST /InitializeService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `SourceServers.InitializeServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### markAsArchived

- **Signature**: `markAsArchived(request?: SourceServers.MarkAsArchivedRequestParams, options?: RequestOptions): ApiPromise<SourceServer, SourceServers.MarkAsArchivedError>`
- **Wire**: `POST /MarkAsArchived`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `SourceServers.MarkAsArchivedError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceServers.MarkAsArchivedRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MarkAsArchivedRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MarkAsArchivedRequest` | `markAsArchivedRequestSchema` | `src/models/mark-as-archived-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

