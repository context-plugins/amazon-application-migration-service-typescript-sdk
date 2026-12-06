<!-- Generated file — do not edit; regenerated with the SDK. -->

# NetworkMigration — operations

Accessor: `client.networkMigration` · Source: `src/resources/network-migration.ts` · 25 operations · Request and error types: namespace `NetworkMigration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNetworkMigrationDefinition

- **Signature**: `createNetworkMigrationDefinition(request?: NetworkMigration.CreateNetworkMigrationDefinitionRequest, options?: RequestOptions): ApiPromise<NetworkMigrationDefinition, NetworkMigration.CreateNetworkMigrationDefinitionError>`
- **Wire**: `POST /network-migration/CreateNetworkMigrationDefinition`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `NetworkMigrationDefinition`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.CreateNetworkMigrationDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.CreateNetworkMigrationDefinitionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationCreateNetworkMigrationDefinitionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationCreateNetworkMigrationDefinitionRequest` | `networkMigrationCreateNetworkMigrationDefinitionRequestSchema` | `src/models/network-migration-create-network-migration-definition-request.ts` |
| `NetworkMigrationDefinition` | `networkMigrationDefinitionSchema` | `src/models/network-migration-definition.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteNetworkMigrationDefinition

- **Signature**: `deleteNetworkMigrationDefinition(request?: NetworkMigration.DeleteNetworkMigrationDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, NetworkMigration.DeleteNetworkMigrationDefinitionError>`
- **Wire**: `POST /network-migration/DeleteNetworkMigrationDefinition`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.DeleteNetworkMigrationDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.DeleteNetworkMigrationDefinitionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationDeleteNetworkMigrationDefinitionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationDeleteNetworkMigrationDefinitionRequest` | `networkMigrationDeleteNetworkMigrationDefinitionRequestSchema` | `src/models/network-migration-delete-network-migration-definition-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getNetworkMigrationDefinition

- **Signature**: `getNetworkMigrationDefinition(request?: NetworkMigration.GetNetworkMigrationDefinitionRequest, options?: RequestOptions): ApiPromise<NetworkMigrationDefinition, NetworkMigration.GetNetworkMigrationDefinitionError>`
- **Wire**: `POST /network-migration/GetNetworkMigrationDefinition`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `NetworkMigrationDefinition`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.GetNetworkMigrationDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.GetNetworkMigrationDefinitionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationGetNetworkMigrationDefinitionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationGetNetworkMigrationDefinitionRequest` | `networkMigrationGetNetworkMigrationDefinitionRequestSchema` | `src/models/network-migration-get-network-migration-definition-request.ts` |
| `NetworkMigrationDefinition` | `networkMigrationDefinitionSchema` | `src/models/network-migration-definition.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getNetworkMigrationMapperSegmentConstruct

- **Signature**: `getNetworkMigrationMapperSegmentConstruct(request?: NetworkMigration.GetNetworkMigrationMapperSegmentConstructRequest, options?: RequestOptions): ApiPromise<GetNetworkMigrationMapperSegmentConstructResponse, NetworkMigration.GetNetworkMigrationMapperSegmentConstructError>`
- **Wire**: `POST /network-migration/GetNetworkMigrationMapperSegmentConstruct`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetNetworkMigrationMapperSegmentConstructResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.GetNetworkMigrationMapperSegmentConstructError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.GetNetworkMigrationMapperSegmentConstructRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationGetNetworkMigrationMapperSegmentConstructRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationGetNetworkMigrationMapperSegmentConstructRequest` | `networkMigrationGetNetworkMigrationMapperSegmentConstructRequestSchema` | `src/models/network-migration-get-network-migration-mapper-segment-construct-request.ts` |
| `GetNetworkMigrationMapperSegmentConstructResponse` | `getNetworkMigrationMapperSegmentConstructResponseSchema` | `src/models/get-network-migration-mapper-segment-construct-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listImportFileEnrichments

- **Signature**: `listImportFileEnrichments(request?: NetworkMigration.ListImportFileEnrichmentsRequest, options?: RequestOptions): ApiPromise<ListImportFileEnrichmentsResponse, NetworkMigration.ListImportFileEnrichmentsError>`
- **Wire**: `POST /network-migration/ListImportFileEnrichments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListImportFileEnrichmentsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListImportFileEnrichmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListImportFileEnrichmentsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListImportFileEnrichmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListImportFileEnrichmentsRequest` | `networkMigrationListImportFileEnrichmentsRequestSchema` | `src/models/network-migration-list-import-file-enrichments-request.ts` |
| `ListImportFileEnrichmentsResponse` | `listImportFileEnrichmentsResponseSchema` | `src/models/list-import-file-enrichments-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNetworkMigrationAnalyses

- **Signature**: `listNetworkMigrationAnalyses(request?: NetworkMigration.ListNetworkMigrationAnalysesRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationAnalysesResponse, NetworkMigration.ListNetworkMigrationAnalysesError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationAnalyses`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationAnalysesResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationAnalysesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationAnalysesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationAnalysesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationAnalysesRequest` | `networkMigrationListNetworkMigrationAnalysesRequestSchema` | `src/models/network-migration-list-network-migration-analyses-request.ts` |
| `ListNetworkMigrationAnalysesResponse` | `listNetworkMigrationAnalysesResponseSchema` | `src/models/list-network-migration-analyses-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNetworkMigrationAnalysisResults

- **Signature**: `listNetworkMigrationAnalysisResults(request?: NetworkMigration.ListNetworkMigrationAnalysisResultsRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationAnalysisResultsResponse, NetworkMigration.ListNetworkMigrationAnalysisResultsError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationAnalysisResults`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationAnalysisResultsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationAnalysisResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationAnalysisResultsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationAnalysisResultsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationAnalysisResultsRequest` | `networkMigrationListNetworkMigrationAnalysisResultsRequestSchema` | `src/models/network-migration-list-network-migration-analysis-results-request.ts` |
| `ListNetworkMigrationAnalysisResultsResponse` | `listNetworkMigrationAnalysisResultsResponseSchema` | `src/models/list-network-migration-analysis-results-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNetworkMigrationCodeGenerationSegments

- **Signature**: `listNetworkMigrationCodeGenerationSegments(request?: NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationCodeGenerationSegmentsResponse, NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationCodeGenerationSegments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationCodeGenerationSegmentsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationCodeGenerationSegmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationCodeGenerationSegmentsRequest` | `networkMigrationListNetworkMigrationCodeGenerationSegmentsRequestSchema` | `src/models/network-migration-list-network-migration-code-generation-segments-request.ts` |
| `ListNetworkMigrationCodeGenerationSegmentsResponse` | `listNetworkMigrationCodeGenerationSegmentsResponseSchema` | `src/models/list-network-migration-code-generation-segments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNetworkMigrationCodeGenerations

- **Signature**: `listNetworkMigrationCodeGenerations(request?: NetworkMigration.ListNetworkMigrationCodeGenerationsRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationCodeGenerationsResponse, NetworkMigration.ListNetworkMigrationCodeGenerationsError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationCodeGenerations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationCodeGenerationsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationCodeGenerationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationCodeGenerationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationCodeGenerationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationCodeGenerationsRequest` | `networkMigrationListNetworkMigrationCodeGenerationsRequestSchema` | `src/models/network-migration-list-network-migration-code-generations-request.ts` |
| `ListNetworkMigrationCodeGenerationsResponse` | `listNetworkMigrationCodeGenerationsResponseSchema` | `src/models/list-network-migration-code-generations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNetworkMigrationDefinitions

- **Signature**: `listNetworkMigrationDefinitions(request?: NetworkMigration.ListNetworkMigrationDefinitionsRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationDefinitionsResponse, NetworkMigration.ListNetworkMigrationDefinitionsError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationDefinitions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationDefinitionsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationDefinitionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationDefinitionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationDefinitionsRequest` | `networkMigrationListNetworkMigrationDefinitionsRequestSchema` | `src/models/network-migration-list-network-migration-definitions-request.ts` |
| `ListNetworkMigrationDefinitionsResponse` | `listNetworkMigrationDefinitionsResponseSchema` | `src/models/list-network-migration-definitions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |

### listNetworkMigrationDeployedStacks

- **Signature**: `listNetworkMigrationDeployedStacks(request?: NetworkMigration.ListNetworkMigrationDeployedStacksRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationDeployedStacksResponse, NetworkMigration.ListNetworkMigrationDeployedStacksError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationDeployedStacks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationDeployedStacksResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationDeployedStacksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationDeployedStacksRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationDeployedStacksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationDeployedStacksRequest` | `networkMigrationListNetworkMigrationDeployedStacksRequestSchema` | `src/models/network-migration-list-network-migration-deployed-stacks-request.ts` |
| `ListNetworkMigrationDeployedStacksResponse` | `listNetworkMigrationDeployedStacksResponseSchema` | `src/models/list-network-migration-deployed-stacks-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNetworkMigrationDeployments

- **Signature**: `listNetworkMigrationDeployments(request?: NetworkMigration.ListNetworkMigrationDeploymentsRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationDeployerJobResponse, NetworkMigration.ListNetworkMigrationDeploymentsError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationDeployments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationDeployerJobResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationDeploymentsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationDeploymentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationDeploymentsRequest` | `networkMigrationListNetworkMigrationDeploymentsRequestSchema` | `src/models/network-migration-list-network-migration-deployments-request.ts` |
| `ListNetworkMigrationDeployerJobResponse` | `listNetworkMigrationDeployerJobResponseSchema` | `src/models/list-network-migration-deployer-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNetworkMigrationExecutions

- **Signature**: `listNetworkMigrationExecutions(request?: NetworkMigration.ListNetworkMigrationExecutionsRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationExecutionsResponse, NetworkMigration.ListNetworkMigrationExecutionsError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationExecutions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationExecutionsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationExecutionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationExecutionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationExecutionsRequest` | `networkMigrationListNetworkMigrationExecutionsRequestSchema` | `src/models/network-migration-list-network-migration-executions-request.ts` |
| `ListNetworkMigrationExecutionsResponse` | `listNetworkMigrationExecutionsResponseSchema` | `src/models/list-network-migration-executions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listNetworkMigrationMapperSegmentConstructs

- **Signature**: `listNetworkMigrationMapperSegmentConstructs(request?: NetworkMigration.ListNetworkMigrationMapperSegmentConstructsRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationMapperSegmentConstructsResponse, NetworkMigration.ListNetworkMigrationMapperSegmentConstructsError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationMapperSegmentConstructs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationMapperSegmentConstructsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationMapperSegmentConstructsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationMapperSegmentConstructsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationMapperSegmentConstructsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationMapperSegmentConstructsRequest` | `networkMigrationListNetworkMigrationMapperSegmentConstructsRequestSchema` | `src/models/network-migration-list-network-migration-mapper-segment-constructs-request.ts` |
| `ListNetworkMigrationMapperSegmentConstructsResponse` | `listNetworkMigrationMapperSegmentConstructsResponseSchema` | `src/models/list-network-migration-mapper-segment-constructs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNetworkMigrationMapperSegments

- **Signature**: `listNetworkMigrationMapperSegments(request?: NetworkMigration.ListNetworkMigrationMapperSegmentsRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationMapperSegmentsResponse, NetworkMigration.ListNetworkMigrationMapperSegmentsError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationMapperSegments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationMapperSegmentsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationMapperSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationMapperSegmentsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationMapperSegmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationMapperSegmentsRequest` | `networkMigrationListNetworkMigrationMapperSegmentsRequestSchema` | `src/models/network-migration-list-network-migration-mapper-segments-request.ts` |
| `ListNetworkMigrationMapperSegmentsResponse` | `listNetworkMigrationMapperSegmentsResponseSchema` | `src/models/list-network-migration-mapper-segments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNetworkMigrationMappingUpdates

- **Signature**: `listNetworkMigrationMappingUpdates(request?: NetworkMigration.ListNetworkMigrationMappingUpdatesRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationMappingUpdatesResponse, NetworkMigration.ListNetworkMigrationMappingUpdatesError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationMappingUpdates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationMappingUpdatesResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationMappingUpdatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationMappingUpdatesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationMappingUpdatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationMappingUpdatesRequest` | `networkMigrationListNetworkMigrationMappingUpdatesRequestSchema` | `src/models/network-migration-list-network-migration-mapping-updates-request.ts` |
| `ListNetworkMigrationMappingUpdatesResponse` | `listNetworkMigrationMappingUpdatesResponseSchema` | `src/models/list-network-migration-mapping-updates-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNetworkMigrationMappings

- **Signature**: `listNetworkMigrationMappings(request?: NetworkMigration.ListNetworkMigrationMappingsRequest, options?: RequestOptions): ApiPromise<ListNetworkMigrationMappingsResponse, NetworkMigration.ListNetworkMigrationMappingsError>`
- **Wire**: `POST /network-migration/ListNetworkMigrationMappings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListNetworkMigrationMappingsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.ListNetworkMigrationMappingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.ListNetworkMigrationMappingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationListNetworkMigrationMappingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationListNetworkMigrationMappingsRequest` | `networkMigrationListNetworkMigrationMappingsRequestSchema` | `src/models/network-migration-list-network-migration-mappings-request.ts` |
| `ListNetworkMigrationMappingsResponse` | `listNetworkMigrationMappingsResponseSchema` | `src/models/list-network-migration-mappings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startImportFileEnrichment

- **Signature**: `startImportFileEnrichment(request?: NetworkMigration.StartImportFileEnrichmentRequest, options?: RequestOptions): ApiPromise<StartImportFileEnrichmentResponse, NetworkMigration.StartImportFileEnrichmentError>`
- **Wire**: `POST /network-migration/StartImportFileEnrichment`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartImportFileEnrichmentResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.StartImportFileEnrichmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.StartImportFileEnrichmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationStartImportFileEnrichmentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationStartImportFileEnrichmentRequest` | `networkMigrationStartImportFileEnrichmentRequestSchema` | `src/models/network-migration-start-import-file-enrichment-request.ts` |
| `StartImportFileEnrichmentResponse` | `startImportFileEnrichmentResponseSchema` | `src/models/start-import-file-enrichment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startNetworkMigrationAnalysis

- **Signature**: `startNetworkMigrationAnalysis(request?: NetworkMigration.StartNetworkMigrationAnalysisRequest, options?: RequestOptions): ApiPromise<StartNetworkMigrationAnalysisResponse, NetworkMigration.StartNetworkMigrationAnalysisError>`
- **Wire**: `POST /network-migration/StartNetworkMigrationAnalysis`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartNetworkMigrationAnalysisResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.StartNetworkMigrationAnalysisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.StartNetworkMigrationAnalysisRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationStartNetworkMigrationAnalysisRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationStartNetworkMigrationAnalysisRequest` | `networkMigrationStartNetworkMigrationAnalysisRequestSchema` | `src/models/network-migration-start-network-migration-analysis-request.ts` |
| `StartNetworkMigrationAnalysisResponse` | `startNetworkMigrationAnalysisResponseSchema` | `src/models/start-network-migration-analysis-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startNetworkMigrationCodeGeneration

- **Signature**: `startNetworkMigrationCodeGeneration(request?: NetworkMigration.StartNetworkMigrationCodeGenerationRequest, options?: RequestOptions): ApiPromise<StartNetworkMigrationCodeGenerationResponse, NetworkMigration.StartNetworkMigrationCodeGenerationError>`
- **Wire**: `POST /network-migration/StartNetworkMigrationCodeGeneration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartNetworkMigrationCodeGenerationResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.StartNetworkMigrationCodeGenerationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.StartNetworkMigrationCodeGenerationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationStartNetworkMigrationCodeGenerationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationStartNetworkMigrationCodeGenerationRequest` | `networkMigrationStartNetworkMigrationCodeGenerationRequestSchema` | `src/models/network-migration-start-network-migration-code-generation-request.ts` |
| `StartNetworkMigrationCodeGenerationResponse` | `startNetworkMigrationCodeGenerationResponseSchema` | `src/models/start-network-migration-code-generation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startNetworkMigrationDeployment

- **Signature**: `startNetworkMigrationDeployment(request?: NetworkMigration.StartNetworkMigrationDeploymentRequest, options?: RequestOptions): ApiPromise<StartNetworkMigrationDeployerJobResponse, NetworkMigration.StartNetworkMigrationDeploymentError>`
- **Wire**: `POST /network-migration/StartNetworkMigrationDeployment`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartNetworkMigrationDeployerJobResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.StartNetworkMigrationDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.StartNetworkMigrationDeploymentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationStartNetworkMigrationDeploymentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationStartNetworkMigrationDeploymentRequest` | `networkMigrationStartNetworkMigrationDeploymentRequestSchema` | `src/models/network-migration-start-network-migration-deployment-request.ts` |
| `StartNetworkMigrationDeployerJobResponse` | `startNetworkMigrationDeployerJobResponseSchema` | `src/models/start-network-migration-deployer-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startNetworkMigrationMapping

- **Signature**: `startNetworkMigrationMapping(request?: NetworkMigration.StartNetworkMigrationMappingRequest, options?: RequestOptions): ApiPromise<StartNetworkMigrationMappingResponse, NetworkMigration.StartNetworkMigrationMappingError>`
- **Wire**: `POST /network-migration/StartNetworkMigrationMapping`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartNetworkMigrationMappingResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.StartNetworkMigrationMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.StartNetworkMigrationMappingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationStartNetworkMigrationMappingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationStartNetworkMigrationMappingRequest` | `networkMigrationStartNetworkMigrationMappingRequestSchema` | `src/models/network-migration-start-network-migration-mapping-request.ts` |
| `StartNetworkMigrationMappingResponse` | `startNetworkMigrationMappingResponseSchema` | `src/models/start-network-migration-mapping-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startNetworkMigrationMappingUpdate

- **Signature**: `startNetworkMigrationMappingUpdate(request?: NetworkMigration.StartNetworkMigrationMappingUpdateRequest, options?: RequestOptions): ApiPromise<StartNetworkMigrationMappingUpdateResponse, NetworkMigration.StartNetworkMigrationMappingUpdateError>`
- **Wire**: `POST /network-migration/StartNetworkMigrationMappingUpdate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartNetworkMigrationMappingUpdateResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.StartNetworkMigrationMappingUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.StartNetworkMigrationMappingUpdateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationStartNetworkMigrationMappingUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationStartNetworkMigrationMappingUpdateRequest` | `networkMigrationStartNetworkMigrationMappingUpdateRequestSchema` | `src/models/network-migration-start-network-migration-mapping-update-request.ts` |
| `StartNetworkMigrationMappingUpdateResponse` | `startNetworkMigrationMappingUpdateResponseSchema` | `src/models/start-network-migration-mapping-update-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateNetworkMigrationDefinition

- **Signature**: `updateNetworkMigrationDefinition(request?: NetworkMigration.UpdateNetworkMigrationDefinitionRequest, options?: RequestOptions): ApiPromise<NetworkMigrationDefinition, NetworkMigration.UpdateNetworkMigrationDefinitionError>`
- **Wire**: `POST /network-migration/UpdateNetworkMigrationDefinition`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `NetworkMigrationDefinition`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.UpdateNetworkMigrationDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.UpdateNetworkMigrationDefinitionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationUpdateNetworkMigrationDefinitionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationUpdateNetworkMigrationDefinitionRequest` | `networkMigrationUpdateNetworkMigrationDefinitionRequestSchema` | `src/models/network-migration-update-network-migration-definition-request.ts` |
| `NetworkMigrationDefinition` | `networkMigrationDefinitionSchema` | `src/models/network-migration-definition.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateNetworkMigrationMapperSegment

- **Signature**: `updateNetworkMigrationMapperSegment(request?: NetworkMigration.UpdateNetworkMigrationMapperSegmentRequest, options?: RequestOptions): ApiPromise<NetworkMigrationMapperSegment, NetworkMigration.UpdateNetworkMigrationMapperSegmentError>`
- **Wire**: `POST /network-migration/UpdateNetworkMigrationMapperSegment`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `NetworkMigrationMapperSegment`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `NetworkMigration.UpdateNetworkMigrationMapperSegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkMigration.UpdateNetworkMigrationMapperSegmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkMigrationUpdateNetworkMigrationMapperSegmentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkMigrationUpdateNetworkMigrationMapperSegmentRequest` | `networkMigrationUpdateNetworkMigrationMapperSegmentRequestSchema` | `src/models/network-migration-update-network-migration-mapper-segment-request.ts` |
| `NetworkMigrationMapperSegment` | `networkMigrationMapperSegmentSchema` | `src/models/network-migration-mapper-segment.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

