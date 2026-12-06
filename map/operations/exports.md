<!-- Generated file — do not edit; regenerated with the SDK. -->

# Exports — operations

Accessor: `client.exports` · Source: `src/resources/exports.ts` · 1 operation · Request and error types: namespace `Exports`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listExportErrors

- **Signature**: `listExportErrors(request?: Exports.ListExportErrorsRequestParams, options?: RequestOptions): ApiPromise<ListExportErrorsResponse, Exports.ListExportErrorsError>`
- **Wire**: `POST /ListExportErrors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListExportErrorsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `Exports.ListExportErrorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Exports.ListExportErrorsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListExportErrorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListExportErrorsRequest` | `listExportErrorsRequestSchema` | `src/models/list-export-errors-request.ts` |
| `ListExportErrorsResponse` | `listExportErrorsResponseSchema` | `src/models/list-export-errors-response.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

