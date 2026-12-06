<!-- Generated file — do not edit; regenerated with the SDK. -->

# LifecycleHooks — operations

Accessor: `client.lifecycleHooks` · Source: `src/resources/lifecycle-hooks.ts` · 2 operations · Request and error types: namespace `LifecycleHooks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listSourceServerActions

- **Signature**: `listSourceServerActions(request?: LifecycleHooks.ListSourceServerActionsRequestParams, options?: RequestOptions): ApiPromise<ListSourceServerActionsResponse, LifecycleHooks.ListSourceServerActionsError>`
- **Wire**: `POST /ListSourceServerActions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSourceServerActionsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `LifecycleHooks.ListSourceServerActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecycleHooks.ListSourceServerActionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListSourceServerActionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSourceServerActionsRequest` | `listSourceServerActionsRequestSchema` | `src/models/list-source-server-actions-request.ts` |
| `ListSourceServerActionsResponse` | `listSourceServerActionsResponseSchema` | `src/models/list-source-server-actions-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

### listTemplateActions

- **Signature**: `listTemplateActions(request?: LifecycleHooks.ListTemplateActionsRequestParams, options?: RequestOptions): ApiPromise<ListTemplateActionsResponse, LifecycleHooks.ListTemplateActionsError>`
- **Wire**: `POST /ListTemplateActions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListTemplateActionsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `LifecycleHooks.ListTemplateActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecycleHooks.ListTemplateActionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListTemplateActionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTemplateActionsRequest` | `listTemplateActionsRequestSchema` | `src/models/list-template-actions-request.ts` |
| `ListTemplateActionsResponse` | `listTemplateActionsResponseSchema` | `src/models/list-template-actions-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

