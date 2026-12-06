<!-- Generated file — do not edit; regenerated with the SDK. -->

# Replication — operations

Accessor: `client.replication` · Source: `src/resources/replication.ts` · 7 operations · Request and error types: namespace `Replication`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createReplicationConfigurationTemplate

- **Signature**: `createReplicationConfigurationTemplate(request?: Replication.CreateReplicationConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise<ReplicationConfigurationTemplate, Replication.CreateReplicationConfigurationTemplateError>`
- **Wire**: `POST /CreateReplicationConfigurationTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReplicationConfigurationTemplate`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Replication.CreateReplicationConfigurationTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.CreateReplicationConfigurationTemplateRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateReplicationConfigurationTemplateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateReplicationConfigurationTemplateRequest` | `createReplicationConfigurationTemplateRequestSchema` | `src/models/create-replication-configuration-template-request.ts` |
| `ReplicationConfigurationTemplate` | `replicationConfigurationTemplateSchema` | `src/models/replication-configuration-template.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### deleteReplicationConfigurationTemplate

- **Signature**: `deleteReplicationConfigurationTemplate(request?: Replication.DeleteReplicationConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Replication.DeleteReplicationConfigurationTemplateError>`
- **Wire**: `POST /DeleteReplicationConfigurationTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Replication.DeleteReplicationConfigurationTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.DeleteReplicationConfigurationTemplateRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteReplicationConfigurationTemplateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteReplicationConfigurationTemplateRequest` | `deleteReplicationConfigurationTemplateRequestSchema` | `src/models/delete-replication-configuration-template-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### describeReplicationConfigurationTemplates

- **Signature**: `describeReplicationConfigurationTemplates(request?: Replication.DescribeReplicationConfigurationTemplatesRequestParams, options?: RequestOptions): ApiPromise<DescribeReplicationConfigurationTemplatesResponse, Replication.DescribeReplicationConfigurationTemplatesError>`
- **Wire**: `POST /DescribeReplicationConfigurationTemplates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeReplicationConfigurationTemplatesResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Replication.DescribeReplicationConfigurationTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.DescribeReplicationConfigurationTemplatesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeReplicationConfigurationTemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeReplicationConfigurationTemplatesRequest` | `describeReplicationConfigurationTemplatesRequestSchema` | `src/models/describe-replication-configuration-templates-request.ts` |
| `DescribeReplicationConfigurationTemplatesResponse` | `describeReplicationConfigurationTemplatesResponseSchema` | `src/models/describe-replication-configuration-templates-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### getReplicationConfiguration

- **Signature**: `getReplicationConfiguration(request?: Replication.GetReplicationConfigurationRequestParams, options?: RequestOptions): ApiPromise<ReplicationConfiguration, Replication.GetReplicationConfigurationError>`
- **Wire**: `POST /GetReplicationConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReplicationConfiguration`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Replication.GetReplicationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.GetReplicationConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetReplicationConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReplicationConfigurationRequest` | `getReplicationConfigurationRequestSchema` | `src/models/get-replication-configuration-request.ts` |
| `ReplicationConfiguration` | `replicationConfigurationSchema` | `src/models/replication-configuration.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### retryDataReplication

- **Signature**: `retryDataReplication(request?: Replication.RetryDataReplicationRequestParams, options?: RequestOptions): ApiPromise<SourceServer, Replication.RetryDataReplicationError>`
- **Wire**: `POST /RetryDataReplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Replication.RetryDataReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.RetryDataReplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RetryDataReplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RetryDataReplicationRequest` | `retryDataReplicationRequestSchema` | `src/models/retry-data-replication-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### updateReplicationConfiguration

- **Signature**: `updateReplicationConfiguration(request?: Replication.UpdateReplicationConfigurationRequestParams, options?: RequestOptions): ApiPromise<ReplicationConfiguration, Replication.UpdateReplicationConfigurationError>`
- **Wire**: `POST /UpdateReplicationConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReplicationConfiguration`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Replication.UpdateReplicationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.UpdateReplicationConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateReplicationConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateReplicationConfigurationRequest` | `updateReplicationConfigurationRequestSchema` | `src/models/update-replication-configuration-request.ts` |
| `ReplicationConfiguration` | `replicationConfigurationSchema` | `src/models/replication-configuration.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### updateReplicationConfigurationTemplate

- **Signature**: `updateReplicationConfigurationTemplate(request?: Replication.UpdateReplicationConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise<ReplicationConfigurationTemplate, Replication.UpdateReplicationConfigurationTemplateError>`
- **Wire**: `POST /UpdateReplicationConfigurationTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReplicationConfigurationTemplate`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Replication.UpdateReplicationConfigurationTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.UpdateReplicationConfigurationTemplateRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateReplicationConfigurationTemplateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateReplicationConfigurationTemplateRequest` | `updateReplicationConfigurationTemplateRequestSchema` | `src/models/update-replication-configuration-template-request.ts` |
| `ReplicationConfigurationTemplate` | `replicationConfigurationTemplateSchema` | `src/models/replication-configuration-template.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

