<!-- Generated file — do not edit; regenerated with the SDK. -->

# VcenterClients — operations

Accessor: `client.vcenterClients` · Source: `src/resources/vcenter-clients.ts` · 1 operation · Request and error types: namespace `VcenterClients`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-application-migration-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeVcenterClients

- **Signature**: `describeVcenterClients(request?: VcenterClients.DescribeVcenterClientsRequest, options?: RequestOptions): ApiPromise<DescribeVcenterClientsResponse, VcenterClients.DescribeVcenterClientsError>`
- **Wire**: `GET /DescribeVcenterClients`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeVcenterClientsResponse`
- **Error**: `AmazonApplicationMigrationServiceError` with `kind: "api"`, an instance of `VcenterClients.DescribeVcenterClientsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"uninitializedAccountException"` [400] `UninitializedAccountException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VcenterClients.DescribeVcenterClientsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeVcenterClientsResponse` | `describeVcenterClientsResponseSchema` | `src/models/describe-vcenter-clients-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UninitializedAccountException` | `uninitializedAccountExceptionSchema` | `src/models/uninitialized-account-exception.ts` |

