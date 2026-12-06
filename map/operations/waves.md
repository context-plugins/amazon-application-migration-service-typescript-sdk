<!-- Generated file — do not edit; regenerated with the SDK. -->

# Waves — operations

Accessor: `client.waves` · Source: `src/resources/waves.ts` · 5 operations · Request and error types: namespace `Waves`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateApplications

- **Signature**: `associateApplications(request?: Waves.AssociateApplicationsRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Waves.AssociateApplicationsError>`
- **Wire**: `POST /AssociateApplications`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Waves.AssociateApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Waves.AssociateApplicationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AssociateApplicationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssociateApplicationsRequest` | `associateApplicationsRequestSchema` | `src/models/associate-applications-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### createWave

- **Signature**: `createWave(request?: Waves.CreateWaveRequestParams, options?: RequestOptions): ApiPromise<Wave, Waves.CreateWaveError>`
- **Wire**: `POST /CreateWave`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Wave`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Waves.CreateWaveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Waves.CreateWaveRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateWaveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateWaveRequest` | `createWaveRequestSchema` | `src/models/create-wave-request.ts` |
| `Wave` | `waveSchema` | `src/models/wave.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### deleteWave

- **Signature**: `deleteWave(request?: Waves.DeleteWaveRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Waves.DeleteWaveError>`
- **Wire**: `POST /DeleteWave`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Waves.DeleteWaveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Waves.DeleteWaveRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteWaveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteWaveRequest` | `deleteWaveRequestSchema` | `src/models/delete-wave-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### listWaves

- **Signature**: `listWaves(request?: Waves.ListWavesRequestParams, options?: RequestOptions): ApiPromise<ListWavesResponse, Waves.ListWavesError>`
- **Wire**: `POST /ListWaves`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListWavesResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Waves.ListWavesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Waves.ListWavesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListWavesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWavesRequest` | `listWavesRequestSchema` | `src/models/list-waves-request.ts` |
| `ListWavesResponse` | `listWavesResponseSchema` | `src/models/list-waves-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### updateWave

- **Signature**: `updateWave(request?: Waves.UpdateWaveRequestParams, options?: RequestOptions): ApiPromise<Wave, Waves.UpdateWaveError>`
- **Wire**: `POST /UpdateWave`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Wave`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Waves.UpdateWaveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Waves.UpdateWaveRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateWaveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateWaveRequest` | `updateWaveRequestSchema` | `src/models/update-wave-request.ts` |
| `Wave` | `waveSchema` | `src/models/wave.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

