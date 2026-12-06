<!-- Generated file — do not edit; regenerated with the SDK. -->

# Launch — operations

Accessor: `client.launch` · Source: `src/resources/launch.ts` · 6 operations · Request and error types: namespace `Launch`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLaunchConfigurationTemplate

- **Signature**: `createLaunchConfigurationTemplate(request?: Launch.CreateLaunchConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise<LaunchConfigurationTemplate, Launch.CreateLaunchConfigurationTemplateError>`
- **Wire**: `POST /CreateLaunchConfigurationTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LaunchConfigurationTemplate`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Launch.CreateLaunchConfigurationTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Launch.CreateLaunchConfigurationTemplateRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateLaunchConfigurationTemplateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateLaunchConfigurationTemplateRequest` | `createLaunchConfigurationTemplateRequestSchema` | `src/models/create-launch-configuration-template-request.ts` |
| `LaunchConfigurationTemplate` | `launchConfigurationTemplateSchema` | `src/models/launch-configuration-template.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### deleteLaunchConfigurationTemplate

- **Signature**: `deleteLaunchConfigurationTemplate(request?: Launch.DeleteLaunchConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Launch.DeleteLaunchConfigurationTemplateError>`
- **Wire**: `POST /DeleteLaunchConfigurationTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Launch.DeleteLaunchConfigurationTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Launch.DeleteLaunchConfigurationTemplateRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteLaunchConfigurationTemplateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteLaunchConfigurationTemplateRequest` | `deleteLaunchConfigurationTemplateRequestSchema` | `src/models/delete-launch-configuration-template-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### describeLaunchConfigurationTemplates

- **Signature**: `describeLaunchConfigurationTemplates(request?: Launch.DescribeLaunchConfigurationTemplatesRequestParams, options?: RequestOptions): ApiPromise<DescribeLaunchConfigurationTemplatesResponse, Launch.DescribeLaunchConfigurationTemplatesError>`
- **Wire**: `POST /DescribeLaunchConfigurationTemplates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeLaunchConfigurationTemplatesResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Launch.DescribeLaunchConfigurationTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Launch.DescribeLaunchConfigurationTemplatesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeLaunchConfigurationTemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeLaunchConfigurationTemplatesRequest` | `describeLaunchConfigurationTemplatesRequestSchema` | `src/models/describe-launch-configuration-templates-request.ts` |
| `DescribeLaunchConfigurationTemplatesResponse` | `describeLaunchConfigurationTemplatesResponseSchema` | `src/models/describe-launch-configuration-templates-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### getLaunchConfiguration

- **Signature**: `getLaunchConfiguration(request?: Launch.GetLaunchConfigurationRequestParams, options?: RequestOptions): ApiPromise<LaunchConfiguration, Launch.GetLaunchConfigurationError>`
- **Wire**: `POST /GetLaunchConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LaunchConfiguration`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Launch.GetLaunchConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Launch.GetLaunchConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetLaunchConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLaunchConfigurationRequest` | `getLaunchConfigurationRequestSchema` | `src/models/get-launch-configuration-request.ts` |
| `LaunchConfiguration` | `launchConfigurationSchema` | `src/models/launch-configuration.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### updateLaunchConfiguration

- **Signature**: `updateLaunchConfiguration(request?: Launch.UpdateLaunchConfigurationRequestParams, options?: RequestOptions): ApiPromise<LaunchConfiguration, Launch.UpdateLaunchConfigurationError>`
- **Wire**: `POST /UpdateLaunchConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LaunchConfiguration`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Launch.UpdateLaunchConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Launch.UpdateLaunchConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateLaunchConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateLaunchConfigurationRequest` | `updateLaunchConfigurationRequestSchema` | `src/models/update-launch-configuration-request.ts` |
| `LaunchConfiguration` | `launchConfigurationSchema` | `src/models/launch-configuration.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### updateLaunchConfigurationTemplate

- **Signature**: `updateLaunchConfigurationTemplate(request?: Launch.UpdateLaunchConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise<LaunchConfigurationTemplate, Launch.UpdateLaunchConfigurationTemplateError>`
- **Wire**: `POST /UpdateLaunchConfigurationTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LaunchConfigurationTemplate`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Launch.UpdateLaunchConfigurationTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Launch.UpdateLaunchConfigurationTemplateRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateLaunchConfigurationTemplateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateLaunchConfigurationTemplateRequest` | `updateLaunchConfigurationTemplateRequestSchema` | `src/models/update-launch-configuration-template-request.ts` |
| `LaunchConfigurationTemplate` | `launchConfigurationTemplateSchema` | `src/models/launch-configuration-template.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

