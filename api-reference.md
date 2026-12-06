# Reference

> Source: [AmazonApplicationMigrationServiceClient](src/client.ts)

## Applications

> Source: [Applications](src/resources/applications.ts)

<details>
<summary><code>archiveApplication(request?: Applications.ArchiveApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;Application, Applications.ArchiveApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Archive application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.archiveApplication();
  // TODO: Handle 'response' of type Application
} catch (err) {
  // TODO: Handle 'err' of type Applications.ArchiveApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.archiveApplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Application
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ArchiveApplicationRequest](src/models/archive-application-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.archiveApplication(request)`

- **OnSuccess**: <code>[Application](src/models/application.ts)</code>
- **OnError**: throws <code>[Applications.ArchiveApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.archiveApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Application, Applications.ArchiveApplicationError&gt;</code>, with `result.value` of type <code>[Application](src/models/application.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateSourceServers(request?: Applications.AssociateSourceServersRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Applications.AssociateSourceServersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associate source servers to application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.associateSourceServers();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Applications.AssociateSourceServersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.associateSourceServers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AssociateSourceServersRequest](src/models/associate-source-servers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.associateSourceServers(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Applications.AssociateSourceServersError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.associateSourceServers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Applications.AssociateSourceServersError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createApplication(request?: Applications.CreateApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;Application, Applications.CreateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.createApplication();
  // TODO: Handle 'response' of type Application
} catch (err) {
  // TODO: Handle 'err' of type Applications.CreateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.createApplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Application
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateApplicationRequest](src/models/create-application-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.createApplication(request)`

- **OnSuccess**: <code>[Application](src/models/application.ts)</code>
- **OnError**: throws <code>[Applications.CreateApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.createApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Application, Applications.CreateApplicationError&gt;</code>, with `result.value` of type <code>[Application](src/models/application.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplication(request?: Applications.DeleteApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Applications.DeleteApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.deleteApplication();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Applications.DeleteApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.deleteApplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteApplicationRequest](src/models/delete-application-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.deleteApplication(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Applications.DeleteApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.deleteApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Applications.DeleteApplicationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateSourceServers(request?: Applications.DisassociateSourceServersRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Applications.DisassociateSourceServersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociate source servers from application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.disassociateSourceServers();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Applications.DisassociateSourceServersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.disassociateSourceServers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisassociateSourceServersRequest](src/models/disassociate-source-servers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.disassociateSourceServers(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Applications.DisassociateSourceServersError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.disassociateSourceServers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Applications.DisassociateSourceServersError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplications(request?: Applications.ListApplicationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListApplicationsResponse, Applications.ListApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all applications or multiple applications by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listApplications();
  // TODO: Handle 'response' of type ListApplicationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.listApplications().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListApplicationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListApplicationsRequest](src/models/list-applications-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listApplications(request)`

- **OnSuccess**: <code>[ListApplicationsResponse](src/models/list-applications-response.ts)</code>
- **OnError**: throws <code>[Applications.ListApplicationsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListApplicationsResponse, Applications.ListApplicationsError&gt;</code>, with `result.value` of type <code>[ListApplicationsResponse](src/models/list-applications-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unarchiveApplication(request?: Applications.UnarchiveApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;Application, Applications.UnarchiveApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unarchive application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.unarchiveApplication();
  // TODO: Handle 'response' of type Application
} catch (err) {
  // TODO: Handle 'err' of type Applications.UnarchiveApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.unarchiveApplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Application
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UnarchiveApplicationRequest](src/models/unarchive-application-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.unarchiveApplication(request)`

- **OnSuccess**: <code>[Application](src/models/application.ts)</code>
- **OnError**: throws <code>[Applications.UnarchiveApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.unarchiveApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Application, Applications.UnarchiveApplicationError&gt;</code>, with `result.value` of type <code>[Application](src/models/application.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApplication(request?: Applications.UpdateApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;Application, Applications.UpdateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.updateApplication();
  // TODO: Handle 'response' of type Application
} catch (err) {
  // TODO: Handle 'err' of type Applications.UpdateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.updateApplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Application
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateApplicationRequest](src/models/update-application-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.updateApplication(request)`

- **OnSuccess**: <code>[Application](src/models/application.ts)</code>
- **OnError**: throws <code>[Applications.UpdateApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.updateApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Application, Applications.UpdateApplicationError&gt;</code>, with `result.value` of type <code>[Application](src/models/application.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Exports

> Source: [Exports](src/resources/exports.ts)

<details>
<summary><code>listExportErrors(request?: Exports.ListExportErrorsRequestParams, options?: RequestOptions): ApiPromise&lt;ListExportErrorsResponse, Exports.ListExportErrorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List export errors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.exports.listExportErrors();
  // TODO: Handle 'response' of type ListExportErrorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Exports.ListExportErrorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exports.listExportErrors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListExportErrorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListExportErrorsRequest](src/models/list-export-errors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exports.listExportErrors(request)`

- **OnSuccess**: <code>[ListExportErrorsResponse](src/models/list-export-errors-response.ts)</code>
- **OnError**: throws <code>[Exports.ListExportErrorsError](src/resources/exports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exports.listExportErrors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListExportErrorsResponse, Exports.ListExportErrorsError&gt;</code>, with `result.value` of type <code>[ListExportErrorsResponse](src/models/list-export-errors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>describeJobLogItems(request?: Jobs.DescribeJobLogItemsRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeJobLogItemsResponse, Jobs.DescribeJobLogItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed job log items with paging.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.describeJobLogItems();
  // TODO: Handle 'response' of type DescribeJobLogItemsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.DescribeJobLogItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.describeJobLogItems().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeJobLogItemsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeJobLogItemsRequest](src/models/describe-job-log-items-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.describeJobLogItems(request)`

- **OnSuccess**: <code>[DescribeJobLogItemsResponse](src/models/describe-job-log-items-response.ts)</code>
- **OnError**: throws <code>[Jobs.DescribeJobLogItemsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.describeJobLogItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeJobLogItemsResponse, Jobs.DescribeJobLogItemsError&gt;</code>, with `result.value` of type <code>[DescribeJobLogItemsResponse](src/models/describe-job-log-items-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeJobs(request?: Jobs.DescribeJobsRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeJobsResponse, Jobs.DescribeJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of Jobs. Use the jobIDs and fromDate and toDate filters to limit which jobs are returned. The response is sorted by creationDateTime - latest date first. Jobs are normally created by the StartTest, StartCutover, and TerminateTargetInstances APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.describeJobs();
  // TODO: Handle 'response' of type DescribeJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.DescribeJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.describeJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeJobsRequest](src/models/describe-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.describeJobs(request)`

- **OnSuccess**: <code>[DescribeJobsResponse](src/models/describe-jobs-response.ts)</code>
- **OnError**: throws <code>[Jobs.DescribeJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.describeJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeJobsResponse, Jobs.DescribeJobsError&gt;</code>, with `result.value` of type <code>[DescribeJobsResponse](src/models/describe-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>finalizeCutover(request?: Jobs.FinalizeCutoverRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, Jobs.FinalizeCutoverError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Finalizes the cutover immediately for specific Source Servers. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. The AWS Replication Agent will receive a command to uninstall itself (within 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be changed to DISCONNECTED; The SourceServer.lifeCycle.state will be changed to CUTOVER; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.etaDateTime will be nullified.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.finalizeCutover();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type Jobs.FinalizeCutoverError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.finalizeCutover().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FinalizeCutoverRequest](src/models/finalize-cutover-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.finalizeCutover(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[Jobs.FinalizeCutoverError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.finalizeCutover(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, Jobs.FinalizeCutoverError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startCutover(request?: Jobs.StartCutoverRequestParams, options?: RequestOptions): ApiPromise&lt;StartCutoverResponse, Jobs.StartCutoverError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Launches a Cutover Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartCutover and changes the SourceServer.lifeCycle.state property to CUTTING_OVER.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.startCutover();
  // TODO: Handle 'response' of type StartCutoverResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.StartCutoverError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.startCutover().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartCutoverResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartCutoverRequest](src/models/start-cutover-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.startCutover(request)`

- **OnSuccess**: <code>[StartCutoverResponse](src/models/start-cutover-response.ts)</code>
- **OnError**: throws <code>[Jobs.StartCutoverError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.startCutover(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartCutoverResponse, Jobs.StartCutoverError&gt;</code>, with `result.value` of type <code>[StartCutoverResponse](src/models/start-cutover-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startTest(request?: Jobs.StartTestRequestParams, options?: RequestOptions): ApiPromise&lt;StartTestResponse, Jobs.StartTestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Launches a Test Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartTest and changes the SourceServer.lifeCycle.state property to TESTING.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.startTest();
  // TODO: Handle 'response' of type StartTestResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.StartTestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.startTest().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartTestResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartTestRequest](src/models/start-test-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.startTest(request)`

- **OnSuccess**: <code>[StartTestResponse](src/models/start-test-response.ts)</code>
- **OnError**: throws <code>[Jobs.StartTestError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.startTest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartTestResponse, Jobs.StartTestError&gt;</code>, with `result.value` of type <code>[StartTestResponse](src/models/start-test-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>terminateTargetInstances(request?: Jobs.TerminateTargetInstancesRequestParams, options?: RequestOptions): ApiPromise&lt;TerminateTargetInstancesResponse, Jobs.TerminateTargetInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a job that terminates specific launched EC2 Test and Cutover instances. This command will not work for any Source Server with a lifecycle.state of TESTING, CUTTING_OVER, or CUTOVER.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.terminateTargetInstances();
  // TODO: Handle 'response' of type TerminateTargetInstancesResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.TerminateTargetInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.terminateTargetInstances().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TerminateTargetInstancesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TerminateTargetInstancesRequest](src/models/terminate-target-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.terminateTargetInstances(request)`

- **OnSuccess**: <code>[TerminateTargetInstancesResponse](src/models/terminate-target-instances-response.ts)</code>
- **OnError**: throws <code>[Jobs.TerminateTargetInstancesError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.terminateTargetInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TerminateTargetInstancesResponse, Jobs.TerminateTargetInstancesError&gt;</code>, with `result.value` of type <code>[TerminateTargetInstancesResponse](src/models/terminate-target-instances-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Launch

> Source: [Launch](src/resources/launch.ts)

<details>
<summary><code>createLaunchConfigurationTemplate(request?: Launch.CreateLaunchConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;LaunchConfigurationTemplate, Launch.CreateLaunchConfigurationTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Launch Configuration Template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.launch.createLaunchConfigurationTemplate();
  // TODO: Handle 'response' of type LaunchConfigurationTemplate
} catch (err) {
  // TODO: Handle 'err' of type Launch.CreateLaunchConfigurationTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.launch.createLaunchConfigurationTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LaunchConfigurationTemplate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateLaunchConfigurationTemplateRequest](src/models/create-launch-configuration-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.launch.createLaunchConfigurationTemplate(request)`

- **OnSuccess**: <code>[LaunchConfigurationTemplate](src/models/launch-configuration-template.ts)</code>
- **OnError**: throws <code>[Launch.CreateLaunchConfigurationTemplateError](src/resources/launch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.launch.createLaunchConfigurationTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LaunchConfigurationTemplate, Launch.CreateLaunchConfigurationTemplateError&gt;</code>, with `result.value` of type <code>[LaunchConfigurationTemplate](src/models/launch-configuration-template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLaunchConfigurationTemplate(request?: Launch.DeleteLaunchConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Launch.DeleteLaunchConfigurationTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a single Launch Configuration Template by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.launch.deleteLaunchConfigurationTemplate();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Launch.DeleteLaunchConfigurationTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.launch.deleteLaunchConfigurationTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteLaunchConfigurationTemplateRequest](src/models/delete-launch-configuration-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.launch.deleteLaunchConfigurationTemplate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Launch.DeleteLaunchConfigurationTemplateError](src/resources/launch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.launch.deleteLaunchConfigurationTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Launch.DeleteLaunchConfigurationTemplateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLaunchConfigurationTemplates(request?: Launch.DescribeLaunchConfigurationTemplatesRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeLaunchConfigurationTemplatesResponse, Launch.DescribeLaunchConfigurationTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.launch.describeLaunchConfigurationTemplates();
  // TODO: Handle 'response' of type DescribeLaunchConfigurationTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Launch.DescribeLaunchConfigurationTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.launch.describeLaunchConfigurationTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeLaunchConfigurationTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeLaunchConfigurationTemplatesRequest](src/models/describe-launch-configuration-templates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.launch.describeLaunchConfigurationTemplates(request)`

- **OnSuccess**: <code>[DescribeLaunchConfigurationTemplatesResponse](src/models/describe-launch-configuration-templates-response.ts)</code>
- **OnError**: throws <code>[Launch.DescribeLaunchConfigurationTemplatesError](src/resources/launch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.launch.describeLaunchConfigurationTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeLaunchConfigurationTemplatesResponse, Launch.DescribeLaunchConfigurationTemplatesError&gt;</code>, with `result.value` of type <code>[DescribeLaunchConfigurationTemplatesResponse](src/models/describe-launch-configuration-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLaunchConfiguration(request?: Launch.GetLaunchConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;LaunchConfiguration, Launch.GetLaunchConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all LaunchConfigurations available, filtered by Source Server IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.launch.getLaunchConfiguration();
  // TODO: Handle 'response' of type LaunchConfiguration
} catch (err) {
  // TODO: Handle 'err' of type Launch.GetLaunchConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.launch.getLaunchConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LaunchConfiguration
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetLaunchConfigurationRequest](src/models/get-launch-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.launch.getLaunchConfiguration(request)`

- **OnSuccess**: <code>[LaunchConfiguration](src/models/launch-configuration.ts)</code>
- **OnError**: throws <code>[Launch.GetLaunchConfigurationError](src/resources/launch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.launch.getLaunchConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LaunchConfiguration, Launch.GetLaunchConfigurationError&gt;</code>, with `result.value` of type <code>[LaunchConfiguration](src/models/launch-configuration.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLaunchConfiguration(request?: Launch.UpdateLaunchConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;LaunchConfiguration, Launch.UpdateLaunchConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates multiple LaunchConfigurations by Source Server ID. bootMode valid values are LEGACY_BIOS | UEFI | USE_SOURCE

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.launch.updateLaunchConfiguration();
  // TODO: Handle 'response' of type LaunchConfiguration
} catch (err) {
  // TODO: Handle 'err' of type Launch.UpdateLaunchConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.launch.updateLaunchConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LaunchConfiguration
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateLaunchConfigurationRequest](src/models/update-launch-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.launch.updateLaunchConfiguration(request)`

- **OnSuccess**: <code>[LaunchConfiguration](src/models/launch-configuration.ts)</code>
- **OnError**: throws <code>[Launch.UpdateLaunchConfigurationError](src/resources/launch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.launch.updateLaunchConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LaunchConfiguration, Launch.UpdateLaunchConfigurationError&gt;</code>, with `result.value` of type <code>[LaunchConfiguration](src/models/launch-configuration.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLaunchConfigurationTemplate(request?: Launch.UpdateLaunchConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;LaunchConfigurationTemplate, Launch.UpdateLaunchConfigurationTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing Launch Configuration Template by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.launch.updateLaunchConfigurationTemplate();
  // TODO: Handle 'response' of type LaunchConfigurationTemplate
} catch (err) {
  // TODO: Handle 'err' of type Launch.UpdateLaunchConfigurationTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.launch.updateLaunchConfigurationTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LaunchConfigurationTemplate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateLaunchConfigurationTemplateRequest](src/models/update-launch-configuration-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.launch.updateLaunchConfigurationTemplate(request)`

- **OnSuccess**: <code>[LaunchConfigurationTemplate](src/models/launch-configuration-template.ts)</code>
- **OnError**: throws <code>[Launch.UpdateLaunchConfigurationTemplateError](src/resources/launch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.launch.updateLaunchConfigurationTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LaunchConfigurationTemplate, Launch.UpdateLaunchConfigurationTemplateError&gt;</code>, with `result.value` of type <code>[LaunchConfigurationTemplate](src/models/launch-configuration-template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LifecycleHooks

> Source: [LifecycleHooks](src/resources/lifecycle-hooks.ts)

<details>
<summary><code>listSourceServerActions(request?: LifecycleHooks.ListSourceServerActionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListSourceServerActionsResponse, LifecycleHooks.ListSourceServerActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List source server post migration custom actions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lifecycleHooks.listSourceServerActions();
  // TODO: Handle 'response' of type ListSourceServerActionsResponse
} catch (err) {
  // TODO: Handle 'err' of type LifecycleHooks.ListSourceServerActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecycleHooks.listSourceServerActions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSourceServerActionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListSourceServerActionsRequest](src/models/list-source-server-actions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecycleHooks.listSourceServerActions(request)`

- **OnSuccess**: <code>[ListSourceServerActionsResponse](src/models/list-source-server-actions-response.ts)</code>
- **OnError**: throws <code>[LifecycleHooks.ListSourceServerActionsError](src/resources/lifecycle-hooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecycleHooks.listSourceServerActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSourceServerActionsResponse, LifecycleHooks.ListSourceServerActionsError&gt;</code>, with `result.value` of type <code>[ListSourceServerActionsResponse](src/models/list-source-server-actions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTemplateActions(request?: LifecycleHooks.ListTemplateActionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListTemplateActionsResponse, LifecycleHooks.ListTemplateActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List template post migration custom actions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lifecycleHooks.listTemplateActions();
  // TODO: Handle 'response' of type ListTemplateActionsResponse
} catch (err) {
  // TODO: Handle 'err' of type LifecycleHooks.ListTemplateActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecycleHooks.listTemplateActions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTemplateActionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListTemplateActionsRequest](src/models/list-template-actions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecycleHooks.listTemplateActions(request)`

- **OnSuccess**: <code>[ListTemplateActionsResponse](src/models/list-template-actions-response.ts)</code>
- **OnError**: throws <code>[LifecycleHooks.ListTemplateActionsError](src/resources/lifecycle-hooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecycleHooks.listTemplateActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTemplateActionsResponse, LifecycleHooks.ListTemplateActionsError&gt;</code>, with `result.value` of type <code>[ListTemplateActionsResponse](src/models/list-template-actions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## NetworkMigration

> Source: [NetworkMigration](src/resources/network-migration.ts)

<details>
<summary><code>createNetworkMigrationDefinition(request?: NetworkMigration.CreateNetworkMigrationDefinitionRequest, options?: RequestOptions): ApiPromise&lt;NetworkMigrationDefinition, NetworkMigration.CreateNetworkMigrationDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new network migration definition that specifies the source and target network configuration for a migration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.createNetworkMigrationDefinition({
    body: {
      name: "network1",
      description: "network 1 description",
      sourceConfigurations: [
        {
          sourceEnvironment: "NSX",
          sourceS3Configuration: {
            s3Bucket: "source_bucket",
            s3BucketOwner: "012345678901",
            s3Key: "source_key",
          },
        },
      ],
      targetS3Configuration: { s3Bucket: "target_bucket", s3BucketOwner: "012345678901" },
      targetNetwork: { topology: "ISOLATED_VPC", inboundCidr: "192.168.1.0/24" },
      targetDeployment: "SINGLE_ACCOUNT",
    },
  });
  // TODO: Handle 'response' of type NetworkMigrationDefinition
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.CreateNetworkMigrationDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .createNetworkMigrationDefinition({
    body: {
      name: "network1",
      description: "network 1 description",
      sourceConfigurations: [
        {
          sourceEnvironment: "NSX",
          sourceS3Configuration: {
            s3Bucket: "source_bucket",
            s3BucketOwner: "012345678901",
            s3Key: "source_key",
          },
        },
      ],
      targetS3Configuration: { s3Bucket: "target_bucket", s3BucketOwner: "012345678901" },
      targetNetwork: { topology: "ISOLATED_VPC", inboundCidr: "192.168.1.0/24" },
      targetDeployment: "SINGLE_ACCOUNT",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NetworkMigrationDefinition
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationCreateNetworkMigrationDefinitionRequest](src/models/network-migration-create-network-migration-definition-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.createNetworkMigrationDefinition(request)`

- **OnSuccess**: <code>[NetworkMigrationDefinition](src/models/network-migration-definition.ts)</code>
- **OnError**: throws <code>[NetworkMigration.CreateNetworkMigrationDefinitionError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.createNetworkMigrationDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NetworkMigrationDefinition, NetworkMigration.CreateNetworkMigrationDefinitionError&gt;</code>, with `result.value` of type <code>[NetworkMigrationDefinition](src/models/network-migration-definition.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteNetworkMigrationDefinition(request?: NetworkMigration.DeleteNetworkMigrationDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, NetworkMigration.DeleteNetworkMigrationDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a network migration definition. This operation removes the migration definition and all associated metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.deleteNetworkMigrationDefinition({
    body: { networkMigrationDefinitionId: "nmd-01234567891234567" },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.DeleteNetworkMigrationDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .deleteNetworkMigrationDefinition({ body: { networkMigrationDefinitionId: "nmd-01234567891234567" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationDeleteNetworkMigrationDefinitionRequest](src/models/network-migration-delete-network-migration-definition-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.deleteNetworkMigrationDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[NetworkMigration.DeleteNetworkMigrationDefinitionError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.deleteNetworkMigrationDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, NetworkMigration.DeleteNetworkMigrationDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNetworkMigrationDefinition(request?: NetworkMigration.GetNetworkMigrationDefinitionRequest, options?: RequestOptions): ApiPromise&lt;NetworkMigrationDefinition, NetworkMigration.GetNetworkMigrationDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details of a network migration definition including source and target configurations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.getNetworkMigrationDefinition({
    body: { networkMigrationDefinitionId: "nmd-01234567891234567" },
  });
  // TODO: Handle 'response' of type NetworkMigrationDefinition
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.GetNetworkMigrationDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .getNetworkMigrationDefinition({ body: { networkMigrationDefinitionId: "nmd-01234567891234567" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NetworkMigrationDefinition
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationGetNetworkMigrationDefinitionRequest](src/models/network-migration-get-network-migration-definition-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.getNetworkMigrationDefinition(request)`

- **OnSuccess**: <code>[NetworkMigrationDefinition](src/models/network-migration-definition.ts)</code>
- **OnError**: throws <code>[NetworkMigration.GetNetworkMigrationDefinitionError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.getNetworkMigrationDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NetworkMigrationDefinition, NetworkMigration.GetNetworkMigrationDefinitionError&gt;</code>, with `result.value` of type <code>[NetworkMigrationDefinition](src/models/network-migration-definition.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNetworkMigrationMapperSegmentConstruct(request?: NetworkMigration.GetNetworkMigrationMapperSegmentConstructRequest, options?: RequestOptions): ApiPromise&lt;GetNetworkMigrationMapperSegmentConstructResponse, NetworkMigration.GetNetworkMigrationMapperSegmentConstructError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about a specific construct within a mapper segment, including its properties and configuration data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.getNetworkMigrationMapperSegmentConstruct({
    body: {
      networkMigrationDefinitionId: "nmd-01234567891234567",
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      segmentId: "12345678-abcd-abcd-efab-0123456789ab",
      constructId: "abc45678-abcd-abcd-efab-012345678abc",
    },
  });
  // TODO: Handle 'response' of type GetNetworkMigrationMapperSegmentConstructResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.GetNetworkMigrationMapperSegmentConstructError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .getNetworkMigrationMapperSegmentConstruct({
    body: {
      networkMigrationDefinitionId: "nmd-01234567891234567",
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      segmentId: "12345678-abcd-abcd-efab-0123456789ab",
      constructId: "abc45678-abcd-abcd-efab-012345678abc",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetNetworkMigrationMapperSegmentConstructResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationGetNetworkMigrationMapperSegmentConstructRequest](src/models/network-migration-get-network-migration-mapper-segment-construct-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.getNetworkMigrationMapperSegmentConstruct(request)`

- **OnSuccess**: <code>[GetNetworkMigrationMapperSegmentConstructResponse](src/models/get-network-migration-mapper-segment-construct-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.GetNetworkMigrationMapperSegmentConstructError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.getNetworkMigrationMapperSegmentConstruct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetNetworkMigrationMapperSegmentConstructResponse, NetworkMigration.GetNetworkMigrationMapperSegmentConstructError&gt;</code>, with `result.value` of type <code>[GetNetworkMigrationMapperSegmentConstructResponse](src/models/get-network-migration-mapper-segment-construct-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listImportFileEnrichments(request?: NetworkMigration.ListImportFileEnrichmentsRequest, options?: RequestOptions): ApiPromise&lt;ListImportFileEnrichmentsResponse, NetworkMigration.ListImportFileEnrichmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists import file enrichment jobs with optional filtering by job IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listImportFileEnrichments({
    body: { filters: { jobIDs: ["01234567-abcd-abcd-efab-0123456789ab"] }, maxResults: 10 },
  });
  // TODO: Handle 'response' of type ListImportFileEnrichmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListImportFileEnrichmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listImportFileEnrichments({
    body: { filters: { jobIDs: ["01234567-abcd-abcd-efab-0123456789ab"] }, maxResults: 10 },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImportFileEnrichmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListImportFileEnrichmentsRequest](src/models/network-migration-list-import-file-enrichments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listImportFileEnrichments(request)`

- **OnSuccess**: <code>[ListImportFileEnrichmentsResponse](src/models/list-import-file-enrichments-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListImportFileEnrichmentsError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listImportFileEnrichments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImportFileEnrichmentsResponse, NetworkMigration.ListImportFileEnrichmentsError&gt;</code>, with `result.value` of type <code>[ListImportFileEnrichmentsResponse](src/models/list-import-file-enrichments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationAnalyses(request?: NetworkMigration.ListNetworkMigrationAnalysesRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationAnalysesResponse, NetworkMigration.ListNetworkMigrationAnalysesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists network migration analysis jobs for a specified execution. Returns information about analysis job status and results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationAnalyses({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationAnalysesResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationAnalysesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationAnalyses({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationAnalysesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationAnalysesRequest](src/models/network-migration-list-network-migration-analyses-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationAnalyses(request)`

- **OnSuccess**: <code>[ListNetworkMigrationAnalysesResponse](src/models/list-network-migration-analyses-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationAnalysesError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationAnalyses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationAnalysesResponse, NetworkMigration.ListNetworkMigrationAnalysesError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationAnalysesResponse](src/models/list-network-migration-analyses-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationAnalysisResults(request?: NetworkMigration.ListNetworkMigrationAnalysisResultsRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationAnalysisResultsResponse, NetworkMigration.ListNetworkMigrationAnalysisResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the results of network migration analyses, showing connectivity and compatibility findings for migrated resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationAnalysisResults({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationAnalysisResultsResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationAnalysisResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationAnalysisResults({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationAnalysisResultsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationAnalysisResultsRequest](src/models/network-migration-list-network-migration-analysis-results-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationAnalysisResults(request)`

- **OnSuccess**: <code>[ListNetworkMigrationAnalysisResultsResponse](src/models/list-network-migration-analysis-results-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationAnalysisResultsError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationAnalysisResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationAnalysisResultsResponse, NetworkMigration.ListNetworkMigrationAnalysisResultsError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationAnalysisResultsResponse](src/models/list-network-migration-analysis-results-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationCodeGenerationSegments(request?: NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationCodeGenerationSegmentsResponse, NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists code generation segments, which represent individual infrastructure components generated as code templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationCodeGenerationSegments({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationCodeGenerationSegmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationCodeGenerationSegments({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationCodeGenerationSegmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationCodeGenerationSegmentsRequest](src/models/network-migration-list-network-migration-code-generation-segments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationCodeGenerationSegments(request)`

- **OnSuccess**: <code>[ListNetworkMigrationCodeGenerationSegmentsResponse](src/models/list-network-migration-code-generation-segments-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationCodeGenerationSegments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationCodeGenerationSegmentsResponse, NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationCodeGenerationSegmentsResponse](src/models/list-network-migration-code-generation-segments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationCodeGenerations(request?: NetworkMigration.ListNetworkMigrationCodeGenerationsRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationCodeGenerationsResponse, NetworkMigration.ListNetworkMigrationCodeGenerationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists network migration code generation jobs, which convert network mappings into infrastructure-as-code templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationCodeGenerations({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationCodeGenerationsResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationCodeGenerationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationCodeGenerations({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationCodeGenerationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationCodeGenerationsRequest](src/models/network-migration-list-network-migration-code-generations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationCodeGenerations(request)`

- **OnSuccess**: <code>[ListNetworkMigrationCodeGenerationsResponse](src/models/list-network-migration-code-generations-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationCodeGenerationsError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationCodeGenerations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationCodeGenerationsResponse, NetworkMigration.ListNetworkMigrationCodeGenerationsError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationCodeGenerationsResponse](src/models/list-network-migration-code-generations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationDefinitions(request?: NetworkMigration.ListNetworkMigrationDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationDefinitionsResponse, NetworkMigration.ListNetworkMigrationDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all network migration definitions in the account, with optional filtering.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationDefinitions({
    body: { filters: { networkMigrationDefinitionIDs: ["nmd-01234567891234567"] } },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationDefinitions({
    body: { filters: { networkMigrationDefinitionIDs: ["nmd-01234567891234567"] } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationDefinitionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationDefinitionsRequest](src/models/network-migration-list-network-migration-definitions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationDefinitions(request)`

- **OnSuccess**: <code>[ListNetworkMigrationDefinitionsResponse](src/models/list-network-migration-definitions-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationDefinitionsError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationDefinitionsResponse, NetworkMigration.ListNetworkMigrationDefinitionsError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationDefinitionsResponse](src/models/list-network-migration-definitions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationDeployedStacks(request?: NetworkMigration.ListNetworkMigrationDeployedStacksRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationDeployedStacksResponse, NetworkMigration.ListNetworkMigrationDeployedStacksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists CloudFormation stacks that have been deployed as part of the network migration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationDeployedStacks({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationDeployedStacksResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationDeployedStacksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationDeployedStacks({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationDeployedStacksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationDeployedStacksRequest](src/models/network-migration-list-network-migration-deployed-stacks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationDeployedStacks(request)`

- **OnSuccess**: <code>[ListNetworkMigrationDeployedStacksResponse](src/models/list-network-migration-deployed-stacks-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationDeployedStacksError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationDeployedStacks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationDeployedStacksResponse, NetworkMigration.ListNetworkMigrationDeployedStacksError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationDeployedStacksResponse](src/models/list-network-migration-deployed-stacks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationDeployments(request?: NetworkMigration.ListNetworkMigrationDeploymentsRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationDeployerJobResponse, NetworkMigration.ListNetworkMigrationDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists network migration deployment jobs and their current status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationDeployments({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationDeployerJobResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationDeployments({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationDeployerJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationDeploymentsRequest](src/models/network-migration-list-network-migration-deployments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationDeployments(request)`

- **OnSuccess**: <code>[ListNetworkMigrationDeployerJobResponse](src/models/list-network-migration-deployer-job-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationDeploymentsError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationDeployerJobResponse, NetworkMigration.ListNetworkMigrationDeploymentsError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationDeployerJobResponse](src/models/list-network-migration-deployer-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationExecutions(request?: NetworkMigration.ListNetworkMigrationExecutionsRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationExecutionsResponse, NetworkMigration.ListNetworkMigrationExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists network migration execution instances for a given definition, showing the status and progress of each execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationExecutions({
    body: { networkMigrationDefinitionId: "nmd-01234567891234567" },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationExecutions({ body: { networkMigrationDefinitionId: "nmd-01234567891234567" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationExecutionsRequest](src/models/network-migration-list-network-migration-executions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationExecutions(request)`

- **OnSuccess**: <code>[ListNetworkMigrationExecutionsResponse](src/models/list-network-migration-executions-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationExecutionsError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationExecutionsResponse, NetworkMigration.ListNetworkMigrationExecutionsError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationExecutionsResponse](src/models/list-network-migration-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationMapperSegmentConstructs(request?: NetworkMigration.ListNetworkMigrationMapperSegmentConstructsRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationMapperSegmentConstructsResponse, NetworkMigration.ListNetworkMigrationMapperSegmentConstructsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists constructs within a mapper segment, representing individual infrastructure components like VPCs, subnets, or security groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationMapperSegmentConstructs({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
      segmentId: "12345678-abcd-abcd-efab-0123456789ab",
    },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationMapperSegmentConstructsResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationMapperSegmentConstructsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationMapperSegmentConstructs({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
      segmentId: "12345678-abcd-abcd-efab-0123456789ab",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationMapperSegmentConstructsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationMapperSegmentConstructsRequest](src/models/network-migration-list-network-migration-mapper-segment-constructs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationMapperSegmentConstructs(request)`

- **OnSuccess**: <code>[ListNetworkMigrationMapperSegmentConstructsResponse](src/models/list-network-migration-mapper-segment-constructs-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationMapperSegmentConstructsError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationMapperSegmentConstructs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationMapperSegmentConstructsResponse, NetworkMigration.ListNetworkMigrationMapperSegmentConstructsError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationMapperSegmentConstructsResponse](src/models/list-network-migration-mapper-segment-constructs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationMapperSegments(request?: NetworkMigration.ListNetworkMigrationMapperSegmentsRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationMapperSegmentsResponse, NetworkMigration.ListNetworkMigrationMapperSegmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists mapper segments, which represent logical groupings of network resources to be migrated together.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationMapperSegments({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationMapperSegmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationMapperSegmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationMapperSegments({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationMapperSegmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationMapperSegmentsRequest](src/models/network-migration-list-network-migration-mapper-segments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationMapperSegments(request)`

- **OnSuccess**: <code>[ListNetworkMigrationMapperSegmentsResponse](src/models/list-network-migration-mapper-segments-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationMapperSegmentsError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationMapperSegments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationMapperSegmentsResponse, NetworkMigration.ListNetworkMigrationMapperSegmentsError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationMapperSegmentsResponse](src/models/list-network-migration-mapper-segments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationMappingUpdates(request?: NetworkMigration.ListNetworkMigrationMappingUpdatesRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationMappingUpdatesResponse, NetworkMigration.ListNetworkMigrationMappingUpdatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists mapping update jobs, which apply customer modifications to the generated network mappings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationMappingUpdates({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationMappingUpdatesResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationMappingUpdatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationMappingUpdates({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationMappingUpdatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationMappingUpdatesRequest](src/models/network-migration-list-network-migration-mapping-updates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationMappingUpdates(request)`

- **OnSuccess**: <code>[ListNetworkMigrationMappingUpdatesResponse](src/models/list-network-migration-mapping-updates-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationMappingUpdatesError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationMappingUpdates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationMappingUpdatesResponse, NetworkMigration.ListNetworkMigrationMappingUpdatesError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationMappingUpdatesResponse](src/models/list-network-migration-mapping-updates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkMigrationMappings(request?: NetworkMigration.ListNetworkMigrationMappingsRequest, options?: RequestOptions): ApiPromise&lt;ListNetworkMigrationMappingsResponse, NetworkMigration.ListNetworkMigrationMappingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists network migration mapping jobs, which analyze and create relationships between source and target network resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.listNetworkMigrationMappings({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type ListNetworkMigrationMappingsResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.ListNetworkMigrationMappingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .listNetworkMigrationMappings({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworkMigrationMappingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationListNetworkMigrationMappingsRequest](src/models/network-migration-list-network-migration-mappings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.listNetworkMigrationMappings(request)`

- **OnSuccess**: <code>[ListNetworkMigrationMappingsResponse](src/models/list-network-migration-mappings-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.ListNetworkMigrationMappingsError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.listNetworkMigrationMappings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworkMigrationMappingsResponse, NetworkMigration.ListNetworkMigrationMappingsError&gt;</code>, with `result.value` of type <code>[ListNetworkMigrationMappingsResponse](src/models/list-network-migration-mappings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startImportFileEnrichment(request?: NetworkMigration.StartImportFileEnrichmentRequest, options?: RequestOptions): ApiPromise&lt;StartImportFileEnrichmentResponse, NetworkMigration.StartImportFileEnrichmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an import file enrichment job to process and enrich network migration import files with additional metadata and IP assignment strategies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.startImportFileEnrichment({
    body: {
      s3BucketSource: {
        s3Bucket: "my-source-bucket",
        s3BucketOwner: "123456789012",
        s3Key: "imports/source-file.csv",
      },
      s3BucketTarget: {
        s3Bucket: "my-target-bucket",
        s3BucketOwner: "123456789012",
        s3Key: "enriched/output.csv",
      },
      ipAssignmentStrategy: "STATIC",
    },
  });
  // TODO: Handle 'response' of type StartImportFileEnrichmentResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.StartImportFileEnrichmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .startImportFileEnrichment({
    body: {
      s3BucketSource: {
        s3Bucket: "my-source-bucket",
        s3BucketOwner: "123456789012",
        s3Key: "imports/source-file.csv",
      },
      s3BucketTarget: {
        s3Bucket: "my-target-bucket",
        s3BucketOwner: "123456789012",
        s3Key: "enriched/output.csv",
      },
      ipAssignmentStrategy: "STATIC",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartImportFileEnrichmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationStartImportFileEnrichmentRequest](src/models/network-migration-start-import-file-enrichment-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.startImportFileEnrichment(request)`

- **OnSuccess**: <code>[StartImportFileEnrichmentResponse](src/models/start-import-file-enrichment-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.StartImportFileEnrichmentError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.startImportFileEnrichment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartImportFileEnrichmentResponse, NetworkMigration.StartImportFileEnrichmentError&gt;</code>, with `result.value` of type <code>[StartImportFileEnrichmentResponse](src/models/start-import-file-enrichment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startNetworkMigrationAnalysis(request?: NetworkMigration.StartNetworkMigrationAnalysisRequest, options?: RequestOptions): ApiPromise&lt;StartNetworkMigrationAnalysisResponse, NetworkMigration.StartNetworkMigrationAnalysisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a network migration analysis job to evaluate connectivity and compatibility of the migration mappings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.startNetworkMigrationAnalysis({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type StartNetworkMigrationAnalysisResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.StartNetworkMigrationAnalysisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .startNetworkMigrationAnalysis({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartNetworkMigrationAnalysisResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationStartNetworkMigrationAnalysisRequest](src/models/network-migration-start-network-migration-analysis-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.startNetworkMigrationAnalysis(request)`

- **OnSuccess**: <code>[StartNetworkMigrationAnalysisResponse](src/models/start-network-migration-analysis-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.StartNetworkMigrationAnalysisError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.startNetworkMigrationAnalysis(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartNetworkMigrationAnalysisResponse, NetworkMigration.StartNetworkMigrationAnalysisError&gt;</code>, with `result.value` of type <code>[StartNetworkMigrationAnalysisResponse](src/models/start-network-migration-analysis-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startNetworkMigrationCodeGeneration(request?: NetworkMigration.StartNetworkMigrationCodeGenerationRequest, options?: RequestOptions): ApiPromise&lt;StartNetworkMigrationCodeGenerationResponse, NetworkMigration.StartNetworkMigrationCodeGenerationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a code generation job to convert network migration mappings into infrastructure-as-code templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.startNetworkMigrationCodeGeneration({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type StartNetworkMigrationCodeGenerationResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.StartNetworkMigrationCodeGenerationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .startNetworkMigrationCodeGeneration({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartNetworkMigrationCodeGenerationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationStartNetworkMigrationCodeGenerationRequest](src/models/network-migration-start-network-migration-code-generation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.startNetworkMigrationCodeGeneration(request)`

- **OnSuccess**: <code>[StartNetworkMigrationCodeGenerationResponse](src/models/start-network-migration-code-generation-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.StartNetworkMigrationCodeGenerationError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.startNetworkMigrationCodeGeneration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartNetworkMigrationCodeGenerationResponse, NetworkMigration.StartNetworkMigrationCodeGenerationError&gt;</code>, with `result.value` of type <code>[StartNetworkMigrationCodeGenerationResponse](src/models/start-network-migration-code-generation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startNetworkMigrationDeployment(request?: NetworkMigration.StartNetworkMigrationDeploymentRequest, options?: RequestOptions): ApiPromise&lt;StartNetworkMigrationDeployerJobResponse, NetworkMigration.StartNetworkMigrationDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a deployment job to create the target network infrastructure based on the generated code templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.startNetworkMigrationDeployment({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type StartNetworkMigrationDeployerJobResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.StartNetworkMigrationDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .startNetworkMigrationDeployment({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartNetworkMigrationDeployerJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationStartNetworkMigrationDeploymentRequest](src/models/network-migration-start-network-migration-deployment-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.startNetworkMigrationDeployment(request)`

- **OnSuccess**: <code>[StartNetworkMigrationDeployerJobResponse](src/models/start-network-migration-deployer-job-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.StartNetworkMigrationDeploymentError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.startNetworkMigrationDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartNetworkMigrationDeployerJobResponse, NetworkMigration.StartNetworkMigrationDeploymentError&gt;</code>, with `result.value` of type <code>[StartNetworkMigrationDeployerJobResponse](src/models/start-network-migration-deployer-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startNetworkMigrationMapping(request?: NetworkMigration.StartNetworkMigrationMappingRequest, options?: RequestOptions): ApiPromise&lt;StartNetworkMigrationMappingResponse, NetworkMigration.StartNetworkMigrationMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the network migration mapping process for a given network migration execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.startNetworkMigrationMapping({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  });
  // TODO: Handle 'response' of type StartNetworkMigrationMappingResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.StartNetworkMigrationMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .startNetworkMigrationMapping({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartNetworkMigrationMappingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationStartNetworkMigrationMappingRequest](src/models/network-migration-start-network-migration-mapping-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.startNetworkMigrationMapping(request)`

- **OnSuccess**: <code>[StartNetworkMigrationMappingResponse](src/models/start-network-migration-mapping-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.StartNetworkMigrationMappingError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.startNetworkMigrationMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartNetworkMigrationMappingResponse, NetworkMigration.StartNetworkMigrationMappingError&gt;</code>, with `result.value` of type <code>[StartNetworkMigrationMappingResponse](src/models/start-network-migration-mapping-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startNetworkMigrationMappingUpdate(request?: NetworkMigration.StartNetworkMigrationMappingUpdateRequest, options?: RequestOptions): ApiPromise&lt;StartNetworkMigrationMappingUpdateResponse, NetworkMigration.StartNetworkMigrationMappingUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a job to apply customer modifications to network migration mappings, such as changing properties.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.startNetworkMigrationMappingUpdate({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
      constructs: [
        {
          segmentId: "12345678-abcd-abcd-efab-0123456789ab",
          constructId: "abc45678-abcd-abcd-efab-012345678abc",
          constructType: "AWS::EC2::VPC",
          operation: { update: { properties: { CidrBlock: "10.31.0.0/22" } } },
        },
      ],
      segments: [
        {
          segmentId: "12345678-abcd-abcd-efab-0123456789ab",
          targetAccount: "234567890123",
          scopeTags: { key1: "val1", key2: "val2" },
        },
      ],
    },
  });
  // TODO: Handle 'response' of type StartNetworkMigrationMappingUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.StartNetworkMigrationMappingUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .startNetworkMigrationMappingUpdate({
    body: {
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      networkMigrationDefinitionId: "nmd-01234567891234567",
      constructs: [
        {
          segmentId: "12345678-abcd-abcd-efab-0123456789ab",
          constructId: "abc45678-abcd-abcd-efab-012345678abc",
          constructType: "AWS::EC2::VPC",
          operation: { update: { properties: { CidrBlock: "10.31.0.0/22" } } },
        },
      ],
      segments: [
        {
          segmentId: "12345678-abcd-abcd-efab-0123456789ab",
          targetAccount: "234567890123",
          scopeTags: { key1: "val1", key2: "val2" },
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartNetworkMigrationMappingUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationStartNetworkMigrationMappingUpdateRequest](src/models/network-migration-start-network-migration-mapping-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.startNetworkMigrationMappingUpdate(request)`

- **OnSuccess**: <code>[StartNetworkMigrationMappingUpdateResponse](src/models/start-network-migration-mapping-update-response.ts)</code>
- **OnError**: throws <code>[NetworkMigration.StartNetworkMigrationMappingUpdateError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.startNetworkMigrationMappingUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartNetworkMigrationMappingUpdateResponse, NetworkMigration.StartNetworkMigrationMappingUpdateError&gt;</code>, with `result.value` of type <code>[StartNetworkMigrationMappingUpdateResponse](src/models/start-network-migration-mapping-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNetworkMigrationDefinition(request?: NetworkMigration.UpdateNetworkMigrationDefinitionRequest, options?: RequestOptions): ApiPromise&lt;NetworkMigrationDefinition, NetworkMigration.UpdateNetworkMigrationDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing network migration definition with new source or target configurations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.updateNetworkMigrationDefinition({
    body: {
      networkMigrationDefinitionId: "nmd-01234567891234567",
      name: "network1",
      description: "network 1 description",
      sourceConfigurations: [
        {
          sourceEnvironment: "NSX",
          sourceS3Configuration: {
            s3Bucket: "source_bucket",
            s3BucketOwner: "012345678901",
            s3Key: "source_key",
          },
        },
      ],
      targetS3Configuration: { s3Bucket: "target_bucket", s3BucketOwner: "012345678901" },
      targetNetwork: { topology: "ISOLATED_VPC", inboundCidr: "192.168.1.0/24" },
    },
  });
  // TODO: Handle 'response' of type NetworkMigrationDefinition
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.UpdateNetworkMigrationDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .updateNetworkMigrationDefinition({
    body: {
      networkMigrationDefinitionId: "nmd-01234567891234567",
      name: "network1",
      description: "network 1 description",
      sourceConfigurations: [
        {
          sourceEnvironment: "NSX",
          sourceS3Configuration: {
            s3Bucket: "source_bucket",
            s3BucketOwner: "012345678901",
            s3Key: "source_key",
          },
        },
      ],
      targetS3Configuration: { s3Bucket: "target_bucket", s3BucketOwner: "012345678901" },
      targetNetwork: { topology: "ISOLATED_VPC", inboundCidr: "192.168.1.0/24" },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NetworkMigrationDefinition
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationUpdateNetworkMigrationDefinitionRequest](src/models/network-migration-update-network-migration-definition-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.updateNetworkMigrationDefinition(request)`

- **OnSuccess**: <code>[NetworkMigrationDefinition](src/models/network-migration-definition.ts)</code>
- **OnError**: throws <code>[NetworkMigration.UpdateNetworkMigrationDefinitionError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.updateNetworkMigrationDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NetworkMigrationDefinition, NetworkMigration.UpdateNetworkMigrationDefinitionError&gt;</code>, with `result.value` of type <code>[NetworkMigrationDefinition](src/models/network-migration-definition.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNetworkMigrationMapperSegment(request?: NetworkMigration.UpdateNetworkMigrationMapperSegmentRequest, options?: RequestOptions): ApiPromise&lt;NetworkMigrationMapperSegment, NetworkMigration.UpdateNetworkMigrationMapperSegmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a mapper segment's configuration, such as changing its scope tags.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.networkMigration.updateNetworkMigrationMapperSegment({
    body: {
      networkMigrationDefinitionId: "nmd-01234567891234567",
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      segmentId: "12345678-abcd-abcd-efab-0123456789ab",
    },
  });
  // TODO: Handle 'response' of type NetworkMigrationMapperSegment
} catch (err) {
  // TODO: Handle 'err' of type NetworkMigration.UpdateNetworkMigrationMapperSegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkMigration
  .updateNetworkMigrationMapperSegment({
    body: {
      networkMigrationDefinitionId: "nmd-01234567891234567",
      networkMigrationExecutionId: "01234567-abcd-abcd-abcd-0123456789ab",
      segmentId: "12345678-abcd-abcd-efab-0123456789ab",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NetworkMigrationMapperSegment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NetworkMigrationUpdateNetworkMigrationMapperSegmentRequest](src/models/network-migration-update-network-migration-mapper-segment-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkMigration.updateNetworkMigrationMapperSegment(request)`

- **OnSuccess**: <code>[NetworkMigrationMapperSegment](src/models/network-migration-mapper-segment.ts)</code>
- **OnError**: throws <code>[NetworkMigration.UpdateNetworkMigrationMapperSegmentError](src/resources/network-migration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkMigration.updateNetworkMigrationMapperSegment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NetworkMigrationMapperSegment, NetworkMigration.UpdateNetworkMigrationMapperSegmentError&gt;</code>, with `result.value` of type <code>[NetworkMigrationMapperSegment](src/models/network-migration-mapper-segment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>archiveWave(request?: Operations.ArchiveWaveRequestParams, options?: RequestOptions): ApiPromise&lt;Wave, Operations.ArchiveWaveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Archive wave.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.archiveWave();
  // TODO: Handle 'response' of type Wave
} catch (err) {
  // TODO: Handle 'err' of type Operations.ArchiveWaveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.archiveWave().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Wave
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ArchiveWaveRequest](src/models/archive-wave-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.archiveWave(request)`

- **OnSuccess**: <code>[Wave](src/models/wave.ts)</code>
- **OnError**: throws <code>[Operations.ArchiveWaveError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.archiveWave(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Wave, Operations.ArchiveWaveError&gt;</code>, with `result.value` of type <code>[Wave](src/models/wave.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>changeServerLifeCycleState(request?: Operations.ChangeServerLifeCycleStateRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, Operations.ChangeServerLifeCycleStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the user to set the SourceServer.LifeCycle.state property for specific Source Server IDs to one of the following: READY_FOR_TEST or READY_FOR_CUTOVER. This command only works if the Source Server is already launchable (dataReplicationInfo.lagDuration is not null.)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.changeServerLifeCycleState();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type Operations.ChangeServerLifeCycleStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.changeServerLifeCycleState().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ChangeServerLifeCycleStateRequest](src/models/change-server-life-cycle-state-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.changeServerLifeCycleState(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[Operations.ChangeServerLifeCycleStateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.changeServerLifeCycleState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, Operations.ChangeServerLifeCycleStateError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createConnector(request?: Operations.CreateConnectorRequestParams, options?: RequestOptions): ApiPromise&lt;Connector, Operations.CreateConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create Connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createConnector();
  // TODO: Handle 'response' of type Connector
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createConnector().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Connector
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateConnectorRequest](src/models/create-connector-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createConnector(request)`

- **OnSuccess**: <code>[Connector](src/models/connector.ts)</code>
- **OnError**: throws <code>[Operations.CreateConnectorError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Connector, Operations.CreateConnectorError&gt;</code>, with `result.value` of type <code>[Connector](src/models/connector.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConnector(request?: Operations.DeleteConnectorRequestParams, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete Connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteConnector();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteConnector().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteConnectorRequest](src/models/delete-connector-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteConnector(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteConnectorError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteConnectorError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteJob(request?: Operations.DeleteJobRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a single Job by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteJob();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteJobRequest](src/models/delete-job-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteJob(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteJobError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteJobError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVcenterClient(request?: Operations.DeleteVcenterClientRequestParams, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteVcenterClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a given vCenter client by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteVcenterClient();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteVcenterClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteVcenterClient().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteVcenterClientRequest](src/models/delete-vcenter-client-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteVcenterClient(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteVcenterClientError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteVcenterClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteVcenterClientError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateApplications(request?: Operations.DisassociateApplicationsRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DisassociateApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociate applications from wave.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disassociateApplications();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.disassociateApplications().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisassociateApplicationsRequest](src/models/disassociate-applications-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateApplications(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DisassociateApplicationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DisassociateApplicationsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnectors(request?: Operations.ListConnectorsRequestParams, options?: RequestOptions): ApiPromise&lt;ListConnectorsResponse, Operations.ListConnectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List Connectors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listConnectors();
  // TODO: Handle 'response' of type ListConnectorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListConnectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listConnectors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConnectorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListConnectorsRequest](src/models/list-connectors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listConnectors(request)`

- **OnSuccess**: <code>[ListConnectorsResponse](src/models/list-connectors-response.ts)</code>
- **OnError**: throws <code>[Operations.ListConnectorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listConnectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConnectorsResponse, Operations.ListConnectorsError&gt;</code>, with `result.value` of type <code>[ListConnectorsResponse](src/models/list-connectors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExports(request?: Operations.ListExportsRequestParams, options?: RequestOptions): ApiPromise&lt;ListExportsResponse, Operations.ListExportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List exports.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listExports();
  // TODO: Handle 'response' of type ListExportsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListExportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listExports().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListExportsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListExportsRequest](src/models/list-exports-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listExports(request)`

- **OnSuccess**: <code>[ListExportsResponse](src/models/list-exports-response.ts)</code>
- **OnError**: throws <code>[Operations.ListExportsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listExports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListExportsResponse, Operations.ListExportsError&gt;</code>, with `result.value` of type <code>[ListExportsResponse](src/models/list-exports-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listImportErrors(request?: Operations.ListImportErrorsRequestParams, options?: RequestOptions): ApiPromise&lt;ListImportErrorsResponse, Operations.ListImportErrorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List import errors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listImportErrors();
  // TODO: Handle 'response' of type ListImportErrorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListImportErrorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listImportErrors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImportErrorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListImportErrorsRequest](src/models/list-import-errors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listImportErrors(request)`

- **OnSuccess**: <code>[ListImportErrorsResponse](src/models/list-import-errors-response.ts)</code>
- **OnError**: throws <code>[Operations.ListImportErrorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listImportErrors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImportErrorsResponse, Operations.ListImportErrorsError&gt;</code>, with `result.value` of type <code>[ListImportErrorsResponse](src/models/list-import-errors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listImports(request?: Operations.ListImportsRequestParams, options?: RequestOptions): ApiPromise&lt;ListImportsResponse, Operations.ListImportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List imports.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listImports();
  // TODO: Handle 'response' of type ListImportsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListImportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listImports().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImportsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListImportsRequest](src/models/list-imports-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listImports(request)`

- **OnSuccess**: <code>[ListImportsResponse](src/models/list-imports-response.ts)</code>
- **OnError**: throws <code>[Operations.ListImportsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listImports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImportsResponse, Operations.ListImportsError&gt;</code>, with `result.value` of type <code>[ListImportsResponse](src/models/list-imports-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listManagedAccounts(request?: Operations.ListManagedAccountsRequestParams, options?: RequestOptions): ApiPromise&lt;ListManagedAccountsResponse, Operations.ListManagedAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List Managed Accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listManagedAccounts();
  // TODO: Handle 'response' of type ListManagedAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListManagedAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listManagedAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListManagedAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListManagedAccountsRequest](src/models/list-managed-accounts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listManagedAccounts(request)`

- **OnSuccess**: <code>[ListManagedAccountsResponse](src/models/list-managed-accounts-response.ts)</code>
- **OnError**: throws <code>[Operations.ListManagedAccountsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listManagedAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListManagedAccountsResponse, Operations.ListManagedAccountsError&gt;</code>, with `result.value` of type <code>[ListManagedAccountsResponse](src/models/list-managed-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pauseReplication(request?: Operations.PauseReplicationRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, Operations.PauseReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Pause Replication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.pauseReplication();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type Operations.PauseReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.pauseReplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PauseReplicationRequest](src/models/pause-replication-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.pauseReplication(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[Operations.PauseReplicationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.pauseReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, Operations.PauseReplicationError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putSourceServerAction(request?: Operations.PutSourceServerActionRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServerActionDocument, Operations.PutSourceServerActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Put source server post migration custom action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putSourceServerAction();
  // TODO: Handle 'response' of type SourceServerActionDocument
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutSourceServerActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putSourceServerAction().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServerActionDocument
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutSourceServerActionRequest](src/models/put-source-server-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putSourceServerAction(request)`

- **OnSuccess**: <code>[SourceServerActionDocument](src/models/source-server-action-document.ts)</code>
- **OnError**: throws <code>[Operations.PutSourceServerActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putSourceServerAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServerActionDocument, Operations.PutSourceServerActionError&gt;</code>, with `result.value` of type <code>[SourceServerActionDocument](src/models/source-server-action-document.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putTemplateAction(request?: Operations.PutTemplateActionRequestParams, options?: RequestOptions): ApiPromise&lt;TemplateActionDocument, Operations.PutTemplateActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Put template post migration custom action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putTemplateAction();
  // TODO: Handle 'response' of type TemplateActionDocument
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutTemplateActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putTemplateAction().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TemplateActionDocument
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutTemplateActionRequest](src/models/put-template-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putTemplateAction(request)`

- **OnSuccess**: <code>[TemplateActionDocument](src/models/template-action-document.ts)</code>
- **OnError**: throws <code>[Operations.PutTemplateActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putTemplateAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TemplateActionDocument, Operations.PutTemplateActionError&gt;</code>, with `result.value` of type <code>[TemplateActionDocument](src/models/template-action-document.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeSourceServerAction(request?: Operations.RemoveSourceServerActionRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.RemoveSourceServerActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove source server post migration custom action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.removeSourceServerAction();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveSourceServerActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.removeSourceServerAction().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RemoveSourceServerActionRequest](src/models/remove-source-server-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeSourceServerAction(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.RemoveSourceServerActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeSourceServerAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.RemoveSourceServerActionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTemplateAction(request?: Operations.RemoveTemplateActionRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.RemoveTemplateActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove template post migration custom action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.removeTemplateAction();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveTemplateActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.removeTemplateAction().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RemoveTemplateActionRequest](src/models/remove-template-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeTemplateAction(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.RemoveTemplateActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeTemplateAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.RemoveTemplateActionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resumeReplication(request?: Operations.ResumeReplicationRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, Operations.ResumeReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resume Replication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.resumeReplication();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type Operations.ResumeReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.resumeReplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ResumeReplicationRequest](src/models/resume-replication-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.resumeReplication(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[Operations.ResumeReplicationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.resumeReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, Operations.ResumeReplicationError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startExport(request?: Operations.StartExportRequestParams, options?: RequestOptions): ApiPromise&lt;StartExportResponse, Operations.StartExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start export.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startExport();
  // TODO: Handle 'response' of type StartExportResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startExport().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartExportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartExportRequest](src/models/start-export-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startExport(request)`

- **OnSuccess**: <code>[StartExportResponse](src/models/start-export-response.ts)</code>
- **OnError**: throws <code>[Operations.StartExportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartExportResponse, Operations.StartExportError&gt;</code>, with `result.value` of type <code>[StartExportResponse](src/models/start-export-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startImport(request?: Operations.StartImportRequestParams, options?: RequestOptions): ApiPromise&lt;StartImportResponse, Operations.StartImportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start import.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startImport();
  // TODO: Handle 'response' of type StartImportResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartImportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startImport().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartImportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartImportRequest](src/models/start-import-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startImport(request)`

- **OnSuccess**: <code>[StartImportResponse](src/models/start-import-response.ts)</code>
- **OnError**: throws <code>[Operations.StartImportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startImport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartImportResponse, Operations.StartImportError&gt;</code>, with `result.value` of type <code>[StartImportResponse](src/models/start-import-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReplication(request?: Operations.StartReplicationRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, Operations.StartReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start replication for source server irrespective of its replication type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startReplication();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startReplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartReplicationRequest](src/models/start-replication-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startReplication(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[Operations.StartReplicationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, Operations.StartReplicationError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopReplication(request?: Operations.StopReplicationRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, Operations.StopReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stop Replication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopReplication();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.stopReplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StopReplicationRequest](src/models/stop-replication-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopReplication(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[Operations.StopReplicationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, Operations.StopReplicationError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unarchiveWave(request?: Operations.UnarchiveWaveRequestParams, options?: RequestOptions): ApiPromise&lt;Wave, Operations.UnarchiveWaveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unarchive wave.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.unarchiveWave();
  // TODO: Handle 'response' of type Wave
} catch (err) {
  // TODO: Handle 'err' of type Operations.UnarchiveWaveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.unarchiveWave().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Wave
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UnarchiveWaveRequest](src/models/unarchive-wave-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.unarchiveWave(request)`

- **OnSuccess**: <code>[Wave](src/models/wave.ts)</code>
- **OnError**: throws <code>[Operations.UnarchiveWaveError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.unarchiveWave(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Wave, Operations.UnarchiveWaveError&gt;</code>, with `result.value` of type <code>[Wave](src/models/wave.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnector(request?: Operations.UpdateConnectorRequestParams, options?: RequestOptions): ApiPromise&lt;Connector, Operations.UpdateConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update Connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateConnector();
  // TODO: Handle 'response' of type Connector
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateConnector().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Connector
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateConnectorRequest](src/models/update-connector-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateConnector(request)`

- **OnSuccess**: <code>[Connector](src/models/connector.ts)</code>
- **OnError**: throws <code>[Operations.UpdateConnectorError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Connector, Operations.UpdateConnectorError&gt;</code>, with `result.value` of type <code>[Connector](src/models/connector.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSourceServer(request?: Operations.UpdateSourceServerRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, Operations.UpdateSourceServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update Source Server.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateSourceServer();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateSourceServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateSourceServer().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateSourceServerRequest](src/models/update-source-server-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateSourceServer(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[Operations.UpdateSourceServerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateSourceServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, Operations.UpdateSourceServerError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSourceServerReplicationType(request?: Operations.UpdateSourceServerReplicationTypeRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, Operations.UpdateSourceServerReplicationTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows you to change between the AGENT_BASED replication type and the SNAPSHOT_SHIPPING replication type. SNAPSHOT_SHIPPING should be used for agentless replication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateSourceServerReplicationType();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateSourceServerReplicationTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateSourceServerReplicationType().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateSourceServerReplicationTypeRequest](src/models/update-source-server-replication-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateSourceServerReplicationType(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[Operations.UpdateSourceServerReplicationTypeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateSourceServerReplicationType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, Operations.UpdateSourceServerReplicationTypeError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Replication

> Source: [Replication](src/resources/replication.ts)

<details>
<summary><code>createReplicationConfigurationTemplate(request?: Replication.CreateReplicationConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;ReplicationConfigurationTemplate, Replication.CreateReplicationConfigurationTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new ReplicationConfigurationTemplate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.createReplicationConfigurationTemplate();
  // TODO: Handle 'response' of type ReplicationConfigurationTemplate
} catch (err) {
  // TODO: Handle 'err' of type Replication.CreateReplicationConfigurationTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication.createReplicationConfigurationTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReplicationConfigurationTemplate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateReplicationConfigurationTemplateRequest](src/models/create-replication-configuration-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.createReplicationConfigurationTemplate(request)`

- **OnSuccess**: <code>[ReplicationConfigurationTemplate](src/models/replication-configuration-template.ts)</code>
- **OnError**: throws <code>[Replication.CreateReplicationConfigurationTemplateError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.createReplicationConfigurationTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReplicationConfigurationTemplate, Replication.CreateReplicationConfigurationTemplateError&gt;</code>, with `result.value` of type <code>[ReplicationConfigurationTemplate](src/models/replication-configuration-template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReplicationConfigurationTemplate(request?: Replication.DeleteReplicationConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Replication.DeleteReplicationConfigurationTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a single Replication Configuration Template by ID

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.deleteReplicationConfigurationTemplate();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Replication.DeleteReplicationConfigurationTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication.deleteReplicationConfigurationTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteReplicationConfigurationTemplateRequest](src/models/delete-replication-configuration-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.deleteReplicationConfigurationTemplate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Replication.DeleteReplicationConfigurationTemplateError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.deleteReplicationConfigurationTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Replication.DeleteReplicationConfigurationTemplateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationConfigurationTemplates(request?: Replication.DescribeReplicationConfigurationTemplatesRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeReplicationConfigurationTemplatesResponse, Replication.DescribeReplicationConfigurationTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all ReplicationConfigurationTemplates, filtered by replication configuration template IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.describeReplicationConfigurationTemplates();
  // TODO: Handle 'response' of type DescribeReplicationConfigurationTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Replication.DescribeReplicationConfigurationTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication.describeReplicationConfigurationTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeReplicationConfigurationTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeReplicationConfigurationTemplatesRequest](src/models/describe-replication-configuration-templates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.describeReplicationConfigurationTemplates(request)`

- **OnSuccess**: <code>[DescribeReplicationConfigurationTemplatesResponse](src/models/describe-replication-configuration-templates-response.ts)</code>
- **OnError**: throws <code>[Replication.DescribeReplicationConfigurationTemplatesError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.describeReplicationConfigurationTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeReplicationConfigurationTemplatesResponse, Replication.DescribeReplicationConfigurationTemplatesError&gt;</code>, with `result.value` of type <code>[DescribeReplicationConfigurationTemplatesResponse](src/models/describe-replication-configuration-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReplicationConfiguration(request?: Replication.GetReplicationConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;ReplicationConfiguration, Replication.GetReplicationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all ReplicationConfigurations, filtered by Source Server ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.getReplicationConfiguration();
  // TODO: Handle 'response' of type ReplicationConfiguration
} catch (err) {
  // TODO: Handle 'err' of type Replication.GetReplicationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication.getReplicationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReplicationConfiguration
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetReplicationConfigurationRequest](src/models/get-replication-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.getReplicationConfiguration(request)`

- **OnSuccess**: <code>[ReplicationConfiguration](src/models/replication-configuration.ts)</code>
- **OnError**: throws <code>[Replication.GetReplicationConfigurationError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.getReplicationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReplicationConfiguration, Replication.GetReplicationConfigurationError&gt;</code>, with `result.value` of type <code>[ReplicationConfiguration](src/models/replication-configuration.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retryDataReplication(request?: Replication.RetryDataReplicationRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, Replication.RetryDataReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Causes the data replication initiation sequence to begin immediately upon next Handshake for specified SourceServer IDs, regardless of when the previous initiation started. This command will not work if the SourceServer is not stalled or is in a DISCONNECTED or STOPPED state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.retryDataReplication();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type Replication.RetryDataReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication.retryDataReplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RetryDataReplicationRequest](src/models/retry-data-replication-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.retryDataReplication(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[Replication.RetryDataReplicationError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.retryDataReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, Replication.RetryDataReplicationError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateReplicationConfiguration(request?: Replication.UpdateReplicationConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;ReplicationConfiguration, Replication.UpdateReplicationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows you to update multiple ReplicationConfigurations by Source Server ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.updateReplicationConfiguration();
  // TODO: Handle 'response' of type ReplicationConfiguration
} catch (err) {
  // TODO: Handle 'err' of type Replication.UpdateReplicationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication.updateReplicationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReplicationConfiguration
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateReplicationConfigurationRequest](src/models/update-replication-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.updateReplicationConfiguration(request)`

- **OnSuccess**: <code>[ReplicationConfiguration](src/models/replication-configuration.ts)</code>
- **OnError**: throws <code>[Replication.UpdateReplicationConfigurationError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.updateReplicationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReplicationConfiguration, Replication.UpdateReplicationConfigurationError&gt;</code>, with `result.value` of type <code>[ReplicationConfiguration](src/models/replication-configuration.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateReplicationConfigurationTemplate(request?: Replication.UpdateReplicationConfigurationTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;ReplicationConfigurationTemplate, Replication.UpdateReplicationConfigurationTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a ReplicationConfigurationTemplate by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.updateReplicationConfigurationTemplate();
  // TODO: Handle 'response' of type ReplicationConfigurationTemplate
} catch (err) {
  // TODO: Handle 'err' of type Replication.UpdateReplicationConfigurationTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication.updateReplicationConfigurationTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReplicationConfigurationTemplate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateReplicationConfigurationTemplateRequest](src/models/update-replication-configuration-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.updateReplicationConfigurationTemplate(request)`

- **OnSuccess**: <code>[ReplicationConfigurationTemplate](src/models/replication-configuration-template.ts)</code>
- **OnError**: throws <code>[Replication.UpdateReplicationConfigurationTemplateError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.updateReplicationConfigurationTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReplicationConfigurationTemplate, Replication.UpdateReplicationConfigurationTemplateError&gt;</code>, with `result.value` of type <code>[ReplicationConfigurationTemplate](src/models/replication-configuration-template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SourceServers

> Source: [SourceServers](src/resources/source-servers.ts)

<details>
<summary><code>deleteSourceServer(request?: SourceServers.DeleteSourceServerRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, SourceServers.DeleteSourceServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a single source server by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceServers.deleteSourceServer();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type SourceServers.DeleteSourceServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceServers.deleteSourceServer().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteSourceServerRequest](src/models/delete-source-server-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceServers.deleteSourceServer(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[SourceServers.DeleteSourceServerError](src/resources/source-servers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceServers.deleteSourceServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, SourceServers.DeleteSourceServerError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSourceServers(request?: SourceServers.DescribeSourceServersRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeSourceServersResponse, SourceServers.DescribeSourceServersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all SourceServers or multiple SourceServers by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceServers.describeSourceServers();
  // TODO: Handle 'response' of type DescribeSourceServersResponse
} catch (err) {
  // TODO: Handle 'err' of type SourceServers.DescribeSourceServersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceServers.describeSourceServers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeSourceServersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeSourceServersRequest](src/models/describe-source-servers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceServers.describeSourceServers(request)`

- **OnSuccess**: <code>[DescribeSourceServersResponse](src/models/describe-source-servers-response.ts)</code>
- **OnError**: throws <code>[SourceServers.DescribeSourceServersError](src/resources/source-servers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceServers.describeSourceServers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeSourceServersResponse, SourceServers.DescribeSourceServersError&gt;</code>, with `result.value` of type <code>[DescribeSourceServersResponse](src/models/describe-source-servers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disconnectFromService(request?: SourceServers.DisconnectFromServiceRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, SourceServers.DisconnectFromServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disconnects specific Source Servers from Application Migration Service. Data replication is stopped immediately. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. If the agent on the source server has not been prevented from communicating with Application Migration Service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.etaDateTime will be nullified.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceServers.disconnectFromService();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type SourceServers.DisconnectFromServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceServers.disconnectFromService().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisconnectFromServiceRequest](src/models/disconnect-from-service-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceServers.disconnectFromService(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[SourceServers.DisconnectFromServiceError](src/resources/source-servers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceServers.disconnectFromService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, SourceServers.DisconnectFromServiceError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>initializeService(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, SourceServers.InitializeServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initialize Application Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceServers.initializeService();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type SourceServers.InitializeServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceServers.initializeService().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceServers.initializeService()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[SourceServers.InitializeServiceError](src/resources/source-servers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceServers.initializeService().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, SourceServers.InitializeServiceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>markAsArchived(request?: SourceServers.MarkAsArchivedRequestParams, options?: RequestOptions): ApiPromise&lt;SourceServer, SourceServers.MarkAsArchivedError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Archives specific Source Servers by setting the SourceServer.isArchived property to true for specified SourceServers by ID. This command only works for SourceServers with a lifecycle state that equals DISCONNECTED or CUTOVER.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceServers.markAsArchived();
  // TODO: Handle 'response' of type SourceServer
} catch (err) {
  // TODO: Handle 'err' of type SourceServers.MarkAsArchivedError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceServers.markAsArchived().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SourceServer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MarkAsArchivedRequest](src/models/mark-as-archived-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceServers.markAsArchived(request)`

- **OnSuccess**: <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: throws <code>[SourceServers.MarkAsArchivedError](src/resources/source-servers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceServers.markAsArchived(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SourceServer, SourceServers.MarkAsArchivedError&gt;</code>, with `result.value` of type <code>[SourceServer](src/models/source-server.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all tags for your Application Migration Service resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | List tags for resource request by ARN. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or overwrites only the specified tags for the specified Application Migration Service resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | Tag resource by ARN. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified set of tags from the specified set of Application Migration Service resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | Untag resource by ARN. |
| <code>tagKeys</code> | <code>string[]</code> | Untag resource by Keys. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## VcenterClients

> Source: [VcenterClients](src/resources/vcenter-clients.ts)

<details>
<summary><code>describeVcenterClients(request?: VcenterClients.DescribeVcenterClientsRequest, options?: RequestOptions): ApiPromise&lt;DescribeVcenterClientsResponse, VcenterClients.DescribeVcenterClientsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the installed vCenter clients.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vcenterClients.describeVcenterClients();
  // TODO: Handle 'response' of type DescribeVcenterClientsResponse
} catch (err) {
  // TODO: Handle 'err' of type VcenterClients.DescribeVcenterClientsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vcenterClients.describeVcenterClients().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeVcenterClientsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Maximum results to be returned in DescribeVcenterClients. |
| <code>nextToken?</code> | <code>string</code> | Next pagination token to be provided for DescribeVcenterClients. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vcenterClients.describeVcenterClients(request)`

- **OnSuccess**: <code>[DescribeVcenterClientsResponse](src/models/describe-vcenter-clients-response.ts)</code>
- **OnError**: throws <code>[VcenterClients.DescribeVcenterClientsError](src/resources/vcenter-clients.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vcenterClients.describeVcenterClients(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeVcenterClientsResponse, VcenterClients.DescribeVcenterClientsError&gt;</code>, with `result.value` of type <code>[DescribeVcenterClientsResponse](src/models/describe-vcenter-clients-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Waves

> Source: [Waves](src/resources/waves.ts)

<details>
<summary><code>associateApplications(request?: Waves.AssociateApplicationsRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Waves.AssociateApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associate applications to wave.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.waves.associateApplications();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Waves.AssociateApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.waves.associateApplications().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AssociateApplicationsRequest](src/models/associate-applications-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.waves.associateApplications(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Waves.AssociateApplicationsError](src/resources/waves.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.waves.associateApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Waves.AssociateApplicationsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createWave(request?: Waves.CreateWaveRequestParams, options?: RequestOptions): ApiPromise&lt;Wave, Waves.CreateWaveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create wave.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.waves.createWave();
  // TODO: Handle 'response' of type Wave
} catch (err) {
  // TODO: Handle 'err' of type Waves.CreateWaveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.waves.createWave().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Wave
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateWaveRequest](src/models/create-wave-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.waves.createWave(request)`

- **OnSuccess**: <code>[Wave](src/models/wave.ts)</code>
- **OnError**: throws <code>[Waves.CreateWaveError](src/resources/waves.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.waves.createWave(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Wave, Waves.CreateWaveError&gt;</code>, with `result.value` of type <code>[Wave](src/models/wave.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWave(request?: Waves.DeleteWaveRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Waves.DeleteWaveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete wave.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.waves.deleteWave();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Waves.DeleteWaveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.waves.deleteWave().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteWaveRequest](src/models/delete-wave-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.waves.deleteWave(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Waves.DeleteWaveError](src/resources/waves.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.waves.deleteWave(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Waves.DeleteWaveError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWaves(request?: Waves.ListWavesRequestParams, options?: RequestOptions): ApiPromise&lt;ListWavesResponse, Waves.ListWavesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all waves or multiple waves by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.waves.listWaves();
  // TODO: Handle 'response' of type ListWavesResponse
} catch (err) {
  // TODO: Handle 'err' of type Waves.ListWavesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.waves.listWaves().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWavesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListWavesRequest](src/models/list-waves-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.waves.listWaves(request)`

- **OnSuccess**: <code>[ListWavesResponse](src/models/list-waves-response.ts)</code>
- **OnError**: throws <code>[Waves.ListWavesError](src/resources/waves.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.waves.listWaves(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWavesResponse, Waves.ListWavesError&gt;</code>, with `result.value` of type <code>[ListWavesResponse](src/models/list-waves-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWave(request?: Waves.UpdateWaveRequestParams, options?: RequestOptions): ApiPromise&lt;Wave, Waves.UpdateWaveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update wave.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.waves.updateWave();
  // TODO: Handle 'response' of type Wave
} catch (err) {
  // TODO: Handle 'err' of type Waves.UpdateWaveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.waves.updateWave().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Wave
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateWaveRequest](src/models/update-wave-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.waves.updateWave(request)`

- **OnSuccess**: <code>[Wave](src/models/wave.ts)</code>
- **OnError**: throws <code>[Waves.UpdateWaveError](src/resources/waves.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.waves.updateWave(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Wave, Waves.UpdateWaveError&gt;</code>, with `result.value` of type <code>[Wave](src/models/wave.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonApplicationMigrationServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

