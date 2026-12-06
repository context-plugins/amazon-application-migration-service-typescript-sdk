<!-- Generated file — do not edit; regenerated with the SDK. -->

# Jobs — operations

Accessor: `client.jobs` · Source: `src/resources/jobs.ts` · 6 operations · Request and error types: namespace `Jobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeJobLogItems

- **Signature**: `describeJobLogItems(request?: Jobs.DescribeJobLogItemsRequestParams, options?: RequestOptions): ApiPromise<DescribeJobLogItemsResponse, Jobs.DescribeJobLogItemsError>`
- **Wire**: `POST /DescribeJobLogItems`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeJobLogItemsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Jobs.DescribeJobLogItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DescribeJobLogItemsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeJobLogItemsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobLogItemsRequest` | `describeJobLogItemsRequestSchema` | `src/models/describe-job-log-items-request.ts` |
| `DescribeJobLogItemsResponse` | `describeJobLogItemsResponseSchema` | `src/models/describe-job-log-items-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### describeJobs

- **Signature**: `describeJobs(request?: Jobs.DescribeJobsRequestParams, options?: RequestOptions): ApiPromise<DescribeJobsResponse, Jobs.DescribeJobsError>`
- **Wire**: `POST /DescribeJobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeJobsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Jobs.DescribeJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DescribeJobsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobsRequest` | `describeJobsRequestSchema` | `src/models/describe-jobs-request.ts` |
| `DescribeJobsResponse` | `describeJobsResponseSchema` | `src/models/describe-jobs-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### finalizeCutover

- **Signature**: `finalizeCutover(request?: Jobs.FinalizeCutoverRequestParams, options?: RequestOptions): ApiPromise<SourceServer, Jobs.FinalizeCutoverError>`
- **Wire**: `POST /FinalizeCutover`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SourceServer`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Jobs.FinalizeCutoverError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.FinalizeCutoverRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinalizeCutoverRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinalizeCutoverRequest` | `finalizeCutoverRequestSchema` | `src/models/finalize-cutover-request.ts` |
| `SourceServer` | `sourceServerSchema` | `src/models/source-server.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### startCutover

- **Signature**: `startCutover(request?: Jobs.StartCutoverRequestParams, options?: RequestOptions): ApiPromise<StartCutoverResponse, Jobs.StartCutoverError>`
- **Wire**: `POST /StartCutover`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartCutoverResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Jobs.StartCutoverError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.StartCutoverRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartCutoverRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartCutoverRequest` | `startCutoverRequestSchema` | `src/models/start-cutover-request.ts` |
| `StartCutoverResponse` | `startCutoverResponseSchema` | `src/models/start-cutover-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### startTest

- **Signature**: `startTest(request?: Jobs.StartTestRequestParams, options?: RequestOptions): ApiPromise<StartTestResponse, Jobs.StartTestError>`
- **Wire**: `POST /StartTest`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartTestResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Jobs.StartTestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.StartTestRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartTestRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartTestRequest` | `startTestRequestSchema` | `src/models/start-test-request.ts` |
| `StartTestResponse` | `startTestResponseSchema` | `src/models/start-test-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### terminateTargetInstances

- **Signature**: `terminateTargetInstances(request?: Jobs.TerminateTargetInstancesRequestParams, options?: RequestOptions): ApiPromise<TerminateTargetInstancesResponse, Jobs.TerminateTargetInstancesError>`
- **Wire**: `POST /TerminateTargetInstances`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TerminateTargetInstancesResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Jobs.TerminateTargetInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.TerminateTargetInstancesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TerminateTargetInstancesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TerminateTargetInstancesRequest` | `terminateTargetInstancesRequestSchema` | `src/models/terminate-target-instances-request.ts` |
| `TerminateTargetInstancesResponse` | `terminateTargetInstancesResponseSchema` | `src/models/terminate-target-instances-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

