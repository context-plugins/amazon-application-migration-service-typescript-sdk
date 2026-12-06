import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getNetworkMigrationMapperSegmentConstructResponseSchema,
  type GetNetworkMigrationMapperSegmentConstructResponse,
} from "../models/get-network-migration-mapper-segment-construct-response.js";
import {
  listImportFileEnrichmentsResponseSchema,
  type ListImportFileEnrichmentsResponse,
} from "../models/list-import-file-enrichments-response.js";
import {
  listNetworkMigrationAnalysesResponseSchema,
  type ListNetworkMigrationAnalysesResponse,
} from "../models/list-network-migration-analyses-response.js";
import {
  listNetworkMigrationAnalysisResultsResponseSchema,
  type ListNetworkMigrationAnalysisResultsResponse,
} from "../models/list-network-migration-analysis-results-response.js";
import {
  listNetworkMigrationCodeGenerationSegmentsResponseSchema,
  type ListNetworkMigrationCodeGenerationSegmentsResponse,
} from "../models/list-network-migration-code-generation-segments-response.js";
import {
  listNetworkMigrationCodeGenerationsResponseSchema,
  type ListNetworkMigrationCodeGenerationsResponse,
} from "../models/list-network-migration-code-generations-response.js";
import {
  listNetworkMigrationDefinitionsResponseSchema,
  type ListNetworkMigrationDefinitionsResponse,
} from "../models/list-network-migration-definitions-response.js";
import {
  listNetworkMigrationDeployedStacksResponseSchema,
  type ListNetworkMigrationDeployedStacksResponse,
} from "../models/list-network-migration-deployed-stacks-response.js";
import {
  listNetworkMigrationDeployerJobResponseSchema,
  type ListNetworkMigrationDeployerJobResponse,
} from "../models/list-network-migration-deployer-job-response.js";
import {
  listNetworkMigrationExecutionsResponseSchema,
  type ListNetworkMigrationExecutionsResponse,
} from "../models/list-network-migration-executions-response.js";
import {
  listNetworkMigrationMapperSegmentConstructsResponseSchema,
  type ListNetworkMigrationMapperSegmentConstructsResponse,
} from "../models/list-network-migration-mapper-segment-constructs-response.js";
import {
  listNetworkMigrationMapperSegmentsResponseSchema,
  type ListNetworkMigrationMapperSegmentsResponse,
} from "../models/list-network-migration-mapper-segments-response.js";
import {
  listNetworkMigrationMappingUpdatesResponseSchema,
  type ListNetworkMigrationMappingUpdatesResponse,
} from "../models/list-network-migration-mapping-updates-response.js";
import {
  listNetworkMigrationMappingsResponseSchema,
  type ListNetworkMigrationMappingsResponse,
} from "../models/list-network-migration-mappings-response.js";
import {
  networkMigrationCreateNetworkMigrationDefinitionRequestSchema,
  type NetworkMigrationCreateNetworkMigrationDefinitionRequest,
} from "../models/network-migration-create-network-migration-definition-request.js";
import {
  networkMigrationDefinitionSchema,
  type NetworkMigrationDefinition,
} from "../models/network-migration-definition.js";
import {
  networkMigrationDeleteNetworkMigrationDefinitionRequestSchema,
  type NetworkMigrationDeleteNetworkMigrationDefinitionRequest,
} from "../models/network-migration-delete-network-migration-definition-request.js";
import {
  networkMigrationGetNetworkMigrationDefinitionRequestSchema,
  type NetworkMigrationGetNetworkMigrationDefinitionRequest,
} from "../models/network-migration-get-network-migration-definition-request.js";
import {
  networkMigrationGetNetworkMigrationMapperSegmentConstructRequestSchema,
  type NetworkMigrationGetNetworkMigrationMapperSegmentConstructRequest,
} from "../models/network-migration-get-network-migration-mapper-segment-construct-request.js";
import {
  networkMigrationListImportFileEnrichmentsRequestSchema,
  type NetworkMigrationListImportFileEnrichmentsRequest,
} from "../models/network-migration-list-import-file-enrichments-request.js";
import {
  networkMigrationListNetworkMigrationAnalysesRequestSchema,
  type NetworkMigrationListNetworkMigrationAnalysesRequest,
} from "../models/network-migration-list-network-migration-analyses-request.js";
import {
  networkMigrationListNetworkMigrationAnalysisResultsRequestSchema,
  type NetworkMigrationListNetworkMigrationAnalysisResultsRequest,
} from "../models/network-migration-list-network-migration-analysis-results-request.js";
import {
  networkMigrationListNetworkMigrationCodeGenerationSegmentsRequestSchema,
  type NetworkMigrationListNetworkMigrationCodeGenerationSegmentsRequest,
} from "../models/network-migration-list-network-migration-code-generation-segments-request.js";
import {
  networkMigrationListNetworkMigrationCodeGenerationsRequestSchema,
  type NetworkMigrationListNetworkMigrationCodeGenerationsRequest,
} from "../models/network-migration-list-network-migration-code-generations-request.js";
import {
  networkMigrationListNetworkMigrationDefinitionsRequestSchema,
  type NetworkMigrationListNetworkMigrationDefinitionsRequest,
} from "../models/network-migration-list-network-migration-definitions-request.js";
import {
  networkMigrationListNetworkMigrationDeployedStacksRequestSchema,
  type NetworkMigrationListNetworkMigrationDeployedStacksRequest,
} from "../models/network-migration-list-network-migration-deployed-stacks-request.js";
import {
  networkMigrationListNetworkMigrationDeploymentsRequestSchema,
  type NetworkMigrationListNetworkMigrationDeploymentsRequest,
} from "../models/network-migration-list-network-migration-deployments-request.js";
import {
  networkMigrationListNetworkMigrationExecutionsRequestSchema,
  type NetworkMigrationListNetworkMigrationExecutionsRequest,
} from "../models/network-migration-list-network-migration-executions-request.js";
import {
  networkMigrationListNetworkMigrationMapperSegmentConstructsRequestSchema,
  type NetworkMigrationListNetworkMigrationMapperSegmentConstructsRequest,
} from "../models/network-migration-list-network-migration-mapper-segment-constructs-request.js";
import {
  networkMigrationListNetworkMigrationMapperSegmentsRequestSchema,
  type NetworkMigrationListNetworkMigrationMapperSegmentsRequest,
} from "../models/network-migration-list-network-migration-mapper-segments-request.js";
import {
  networkMigrationListNetworkMigrationMappingUpdatesRequestSchema,
  type NetworkMigrationListNetworkMigrationMappingUpdatesRequest,
} from "../models/network-migration-list-network-migration-mapping-updates-request.js";
import {
  networkMigrationListNetworkMigrationMappingsRequestSchema,
  type NetworkMigrationListNetworkMigrationMappingsRequest,
} from "../models/network-migration-list-network-migration-mappings-request.js";
import {
  networkMigrationMapperSegmentSchema,
  type NetworkMigrationMapperSegment,
} from "../models/network-migration-mapper-segment.js";
import {
  networkMigrationStartImportFileEnrichmentRequestSchema,
  type NetworkMigrationStartImportFileEnrichmentRequest,
} from "../models/network-migration-start-import-file-enrichment-request.js";
import {
  networkMigrationStartNetworkMigrationAnalysisRequestSchema,
  type NetworkMigrationStartNetworkMigrationAnalysisRequest,
} from "../models/network-migration-start-network-migration-analysis-request.js";
import {
  networkMigrationStartNetworkMigrationCodeGenerationRequestSchema,
  type NetworkMigrationStartNetworkMigrationCodeGenerationRequest,
} from "../models/network-migration-start-network-migration-code-generation-request.js";
import {
  networkMigrationStartNetworkMigrationDeploymentRequestSchema,
  type NetworkMigrationStartNetworkMigrationDeploymentRequest,
} from "../models/network-migration-start-network-migration-deployment-request.js";
import {
  networkMigrationStartNetworkMigrationMappingRequestSchema,
  type NetworkMigrationStartNetworkMigrationMappingRequest,
} from "../models/network-migration-start-network-migration-mapping-request.js";
import {
  networkMigrationStartNetworkMigrationMappingUpdateRequestSchema,
  type NetworkMigrationStartNetworkMigrationMappingUpdateRequest,
} from "../models/network-migration-start-network-migration-mapping-update-request.js";
import {
  networkMigrationUpdateNetworkMigrationDefinitionRequestSchema,
  type NetworkMigrationUpdateNetworkMigrationDefinitionRequest,
} from "../models/network-migration-update-network-migration-definition-request.js";
import {
  networkMigrationUpdateNetworkMigrationMapperSegmentRequestSchema,
  type NetworkMigrationUpdateNetworkMigrationMapperSegmentRequest,
} from "../models/network-migration-update-network-migration-mapper-segment-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startImportFileEnrichmentResponseSchema,
  type StartImportFileEnrichmentResponse,
} from "../models/start-import-file-enrichment-response.js";
import {
  startNetworkMigrationAnalysisResponseSchema,
  type StartNetworkMigrationAnalysisResponse,
} from "../models/start-network-migration-analysis-response.js";
import {
  startNetworkMigrationCodeGenerationResponseSchema,
  type StartNetworkMigrationCodeGenerationResponse,
} from "../models/start-network-migration-code-generation-response.js";
import {
  startNetworkMigrationDeployerJobResponseSchema,
  type StartNetworkMigrationDeployerJobResponse,
} from "../models/start-network-migration-deployer-job-response.js";
import {
  startNetworkMigrationMappingResponseSchema,
  type StartNetworkMigrationMappingResponse,
} from "../models/start-network-migration-mapping-response.js";
import {
  startNetworkMigrationMappingUpdateResponseSchema,
  type StartNetworkMigrationMappingUpdateResponse,
} from "../models/start-network-migration-mapping-update-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class NetworkMigration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Network Migration Definition
   *
   * @remarks
   * Creates a new network migration definition that specifies the source and target network
   * configuration for a migration.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.CreateNetworkMigrationDefinitionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createNetworkMigrationDefinition(
    request: NetworkMigration.CreateNetworkMigrationDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<NetworkMigrationDefinition, NetworkMigration.CreateNetworkMigrationDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/CreateNetworkMigrationDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationCreateNetworkMigrationDefinitionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: networkMigrationDefinitionSchema },
        errorFactory: NetworkMigration.CreateNetworkMigrationDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Network Migration Definition
   *
   * @remarks
   * Deletes a network migration definition. This operation removes the migration definition and all
   * associated metadata.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.DeleteNetworkMigrationDefinitionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteNetworkMigrationDefinition(
    request: NetworkMigration.DeleteNetworkMigrationDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, NetworkMigration.DeleteNetworkMigrationDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/DeleteNetworkMigrationDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationDeleteNetworkMigrationDefinitionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: NetworkMigration.DeleteNetworkMigrationDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Network Migration Definition
   *
   * @remarks
   * Retrieves the details of a network migration definition including source and target
   * configurations.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.GetNetworkMigrationDefinitionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNetworkMigrationDefinition(
    request: NetworkMigration.GetNetworkMigrationDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<NetworkMigrationDefinition, NetworkMigration.GetNetworkMigrationDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/GetNetworkMigrationDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationGetNetworkMigrationDefinitionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: networkMigrationDefinitionSchema },
        errorFactory: NetworkMigration.GetNetworkMigrationDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Network Migration Mapper Segment Construct
   *
   * @remarks
   * Retrieves detailed information about a specific construct within a mapper segment, including
   * its properties and configuration data.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.GetNetworkMigrationMapperSegmentConstructError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNetworkMigrationMapperSegmentConstruct(
    request: NetworkMigration.GetNetworkMigrationMapperSegmentConstructRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    GetNetworkMigrationMapperSegmentConstructResponse,
    NetworkMigration.GetNetworkMigrationMapperSegmentConstructError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/GetNetworkMigrationMapperSegmentConstruct"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => networkMigrationGetNetworkMigrationMapperSegmentConstructRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: getNetworkMigrationMapperSegmentConstructResponseSchema },
        errorFactory: NetworkMigration.GetNetworkMigrationMapperSegmentConstructError,
      },
      options,
    );
  }

  /**
   * List Import File Enrichments
   *
   * @remarks
   * Lists import file enrichment jobs with optional filtering by job IDs.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListImportFileEnrichmentsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listImportFileEnrichments(
    request: NetworkMigration.ListImportFileEnrichmentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListImportFileEnrichmentsResponse, NetworkMigration.ListImportFileEnrichmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListImportFileEnrichments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListImportFileEnrichmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listImportFileEnrichmentsResponseSchema },
        errorFactory: NetworkMigration.ListImportFileEnrichmentsError,
      },
      options,
    );
  }

  /**
   * List Network Migration Analyses
   *
   * @remarks
   * Lists network migration analysis jobs for a specified execution. Returns information about
   * analysis job status and results.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationAnalysesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationAnalyses(
    request: NetworkMigration.ListNetworkMigrationAnalysesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListNetworkMigrationAnalysesResponse, NetworkMigration.ListNetworkMigrationAnalysesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationAnalyses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListNetworkMigrationAnalysesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationAnalysesResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationAnalysesError,
      },
      options,
    );
  }

  /**
   * List Network Migration Analysis Results
   *
   * @remarks
   * Lists the results of network migration analyses, showing connectivity and compatibility
   * findings for migrated resources.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationAnalysisResultsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationAnalysisResults(
    request: NetworkMigration.ListNetworkMigrationAnalysisResultsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkMigrationAnalysisResultsResponse,
    NetworkMigration.ListNetworkMigrationAnalysisResultsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationAnalysisResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListNetworkMigrationAnalysisResultsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationAnalysisResultsResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationAnalysisResultsError,
      },
      options,
    );
  }

  /**
   * List Network Migration Code Generation Segments
   *
   * @remarks
   * Lists code generation segments, which represent individual infrastructure components generated
   * as code templates.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationCodeGenerationSegments(
    request: NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkMigrationCodeGenerationSegmentsResponse,
    NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationCodeGenerationSegments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => networkMigrationListNetworkMigrationCodeGenerationSegmentsRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationCodeGenerationSegmentsResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationCodeGenerationSegmentsError,
      },
      options,
    );
  }

  /**
   * List Network Migration Code Generations
   *
   * @remarks
   * Lists network migration code generation jobs, which convert network mappings into
   * infrastructure-as-code templates.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationCodeGenerationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationCodeGenerations(
    request: NetworkMigration.ListNetworkMigrationCodeGenerationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkMigrationCodeGenerationsResponse,
    NetworkMigration.ListNetworkMigrationCodeGenerationsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationCodeGenerations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListNetworkMigrationCodeGenerationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationCodeGenerationsResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationCodeGenerationsError,
      },
      options,
    );
  }

  /**
   * List Network Migration Definitions
   *
   * @remarks
   * Lists all network migration definitions in the account, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationDefinitionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationDefinitions(
    request: NetworkMigration.ListNetworkMigrationDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkMigrationDefinitionsResponse,
    NetworkMigration.ListNetworkMigrationDefinitionsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationDefinitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListNetworkMigrationDefinitionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationDefinitionsResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationDefinitionsError,
      },
      options,
    );
  }

  /**
   * List Network Migration Deployed Stacks
   *
   * @remarks
   * Lists CloudFormation stacks that have been deployed as part of the network migration.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationDeployedStacksError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationDeployedStacks(
    request: NetworkMigration.ListNetworkMigrationDeployedStacksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkMigrationDeployedStacksResponse,
    NetworkMigration.ListNetworkMigrationDeployedStacksError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationDeployedStacks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListNetworkMigrationDeployedStacksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationDeployedStacksResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationDeployedStacksError,
      },
      options,
    );
  }

  /**
   * List Network Migration Deployments
   *
   * @remarks
   * Lists network migration deployment jobs and their current status.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationDeploymentsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationDeployments(
    request: NetworkMigration.ListNetworkMigrationDeploymentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkMigrationDeployerJobResponse,
    NetworkMigration.ListNetworkMigrationDeploymentsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationDeployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListNetworkMigrationDeploymentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationDeployerJobResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationDeploymentsError,
      },
      options,
    );
  }

  /**
   * List Network Migration Executions
   *
   * @remarks
   * Lists network migration execution instances for a given definition, showing the status and
   * progress of each execution.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationExecutionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationExecutions(
    request: NetworkMigration.ListNetworkMigrationExecutionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkMigrationExecutionsResponse,
    NetworkMigration.ListNetworkMigrationExecutionsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationExecutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListNetworkMigrationExecutionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationExecutionsResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationExecutionsError,
      },
      options,
    );
  }

  /**
   * List Network Migration Mapper Segment Constructs
   *
   * @remarks
   * Lists constructs within a mapper segment, representing individual infrastructure components
   * like VPCs, subnets, or security groups.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationMapperSegmentConstructsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationMapperSegmentConstructs(
    request: NetworkMigration.ListNetworkMigrationMapperSegmentConstructsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkMigrationMapperSegmentConstructsResponse,
    NetworkMigration.ListNetworkMigrationMapperSegmentConstructsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationMapperSegmentConstructs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => networkMigrationListNetworkMigrationMapperSegmentConstructsRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationMapperSegmentConstructsResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationMapperSegmentConstructsError,
      },
      options,
    );
  }

  /**
   * List Network Migration Mapper Segments
   *
   * @remarks
   * Lists mapper segments, which represent logical groupings of network resources to be migrated
   * together.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationMapperSegmentsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationMapperSegments(
    request: NetworkMigration.ListNetworkMigrationMapperSegmentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkMigrationMapperSegmentsResponse,
    NetworkMigration.ListNetworkMigrationMapperSegmentsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationMapperSegments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListNetworkMigrationMapperSegmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationMapperSegmentsResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationMapperSegmentsError,
      },
      options,
    );
  }

  /**
   * List Network Migration Mapping Updates
   *
   * @remarks
   * Lists mapping update jobs, which apply customer modifications to the generated network
   * mappings.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationMappingUpdatesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationMappingUpdates(
    request: NetworkMigration.ListNetworkMigrationMappingUpdatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkMigrationMappingUpdatesResponse,
    NetworkMigration.ListNetworkMigrationMappingUpdatesError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationMappingUpdates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListNetworkMigrationMappingUpdatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationMappingUpdatesResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationMappingUpdatesError,
      },
      options,
    );
  }

  /**
   * List Network Migration Mappings
   *
   * @remarks
   * Lists network migration mapping jobs, which analyze and create relationships between source and
   * target network resources.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.ListNetworkMigrationMappingsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkMigrationMappings(
    request: NetworkMigration.ListNetworkMigrationMappingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListNetworkMigrationMappingsResponse, NetworkMigration.ListNetworkMigrationMappingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/ListNetworkMigrationMappings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationListNetworkMigrationMappingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listNetworkMigrationMappingsResponseSchema },
        errorFactory: NetworkMigration.ListNetworkMigrationMappingsError,
      },
      options,
    );
  }

  /**
   * Start Import File Enrichment
   *
   * @remarks
   * Starts an import file enrichment job to process and enrich network migration import files with
   * additional metadata and IP assignment strategies.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.StartImportFileEnrichmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startImportFileEnrichment(
    request: NetworkMigration.StartImportFileEnrichmentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartImportFileEnrichmentResponse, NetworkMigration.StartImportFileEnrichmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/StartImportFileEnrichment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationStartImportFileEnrichmentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startImportFileEnrichmentResponseSchema },
        errorFactory: NetworkMigration.StartImportFileEnrichmentError,
      },
      options,
    );
  }

  /**
   * Start Network Migration Analysis
   *
   * @remarks
   * Starts a network migration analysis job to evaluate connectivity and compatibility of the
   * migration mappings.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.StartNetworkMigrationAnalysisError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startNetworkMigrationAnalysis(
    request: NetworkMigration.StartNetworkMigrationAnalysisRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartNetworkMigrationAnalysisResponse, NetworkMigration.StartNetworkMigrationAnalysisError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/StartNetworkMigrationAnalysis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationStartNetworkMigrationAnalysisRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startNetworkMigrationAnalysisResponseSchema },
        errorFactory: NetworkMigration.StartNetworkMigrationAnalysisError,
      },
      options,
    );
  }

  /**
   * Start Network Migration Code Generation
   *
   * @remarks
   * Starts a code generation job to convert network migration mappings into infrastructure-as-code
   * templates.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.StartNetworkMigrationCodeGenerationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startNetworkMigrationCodeGeneration(
    request: NetworkMigration.StartNetworkMigrationCodeGenerationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    StartNetworkMigrationCodeGenerationResponse,
    NetworkMigration.StartNetworkMigrationCodeGenerationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/StartNetworkMigrationCodeGeneration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationStartNetworkMigrationCodeGenerationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startNetworkMigrationCodeGenerationResponseSchema },
        errorFactory: NetworkMigration.StartNetworkMigrationCodeGenerationError,
      },
      options,
    );
  }

  /**
   * Start Network Migration Deployment
   *
   * @remarks
   * Starts a deployment job to create the target network infrastructure based on the generated code
   * templates.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.StartNetworkMigrationDeploymentError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startNetworkMigrationDeployment(
    request: NetworkMigration.StartNetworkMigrationDeploymentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    StartNetworkMigrationDeployerJobResponse,
    NetworkMigration.StartNetworkMigrationDeploymentError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/StartNetworkMigrationDeployment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationStartNetworkMigrationDeploymentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startNetworkMigrationDeployerJobResponseSchema },
        errorFactory: NetworkMigration.StartNetworkMigrationDeploymentError,
      },
      options,
    );
  }

  /**
   * Start Network Migration Mapping
   *
   * @remarks
   * Starts the network migration mapping process for a given network migration execution.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.StartNetworkMigrationMappingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startNetworkMigrationMapping(
    request: NetworkMigration.StartNetworkMigrationMappingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartNetworkMigrationMappingResponse, NetworkMigration.StartNetworkMigrationMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/StartNetworkMigrationMapping"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationStartNetworkMigrationMappingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startNetworkMigrationMappingResponseSchema },
        errorFactory: NetworkMigration.StartNetworkMigrationMappingError,
      },
      options,
    );
  }

  /**
   * Start Network Migration Mapping Update
   *
   * @remarks
   * Starts a job to apply customer modifications to network migration mappings, such as changing
   * properties.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.StartNetworkMigrationMappingUpdateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startNetworkMigrationMappingUpdate(
    request: NetworkMigration.StartNetworkMigrationMappingUpdateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    StartNetworkMigrationMappingUpdateResponse,
    NetworkMigration.StartNetworkMigrationMappingUpdateError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/StartNetworkMigrationMappingUpdate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationStartNetworkMigrationMappingUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startNetworkMigrationMappingUpdateResponseSchema },
        errorFactory: NetworkMigration.StartNetworkMigrationMappingUpdateError,
      },
      options,
    );
  }

  /**
   * Update Network Migration Definition
   *
   * @remarks
   * Updates an existing network migration definition with new source or target configurations.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.UpdateNetworkMigrationDefinitionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateNetworkMigrationDefinition(
    request: NetworkMigration.UpdateNetworkMigrationDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<NetworkMigrationDefinition, NetworkMigration.UpdateNetworkMigrationDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/UpdateNetworkMigrationDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationUpdateNetworkMigrationDefinitionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: networkMigrationDefinitionSchema },
        errorFactory: NetworkMigration.UpdateNetworkMigrationDefinitionError,
      },
      options,
    );
  }

  /**
   * Update Network Migration Mapper Segment
   *
   * @remarks
   * Updates a mapper segment's configuration, such as changing its scope tags.
   *
   * @returns Success
   *
   * @throws {@link NetworkMigration.UpdateNetworkMigrationMapperSegmentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateNetworkMigrationMapperSegment(
    request: NetworkMigration.UpdateNetworkMigrationMapperSegmentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<NetworkMigrationMapperSegment, NetworkMigration.UpdateNetworkMigrationMapperSegmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/network-migration/UpdateNetworkMigrationMapperSegment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkMigrationUpdateNetworkMigrationMapperSegmentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: networkMigrationMapperSegmentSchema },
        errorFactory: NetworkMigration.UpdateNetworkMigrationMapperSegmentError,
      },
      options,
    );
  }
}

export namespace NetworkMigration {
  export type CreateNetworkMigrationDefinitionRequest = {
    body?: NetworkMigrationCreateNetworkMigrationDefinitionRequest;
  };

  export class CreateNetworkMigrationDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateNetworkMigrationDefinitionError> = [
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteNetworkMigrationDefinitionRequest = {
    body?: NetworkMigrationDeleteNetworkMigrationDefinitionRequest;
  };

  export class DeleteNetworkMigrationDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNetworkMigrationDefinitionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetNetworkMigrationDefinitionRequest = {
    body?: NetworkMigrationGetNetworkMigrationDefinitionRequest;
  };

  export class GetNetworkMigrationDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNetworkMigrationDefinitionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetNetworkMigrationMapperSegmentConstructRequest = {
    body?: NetworkMigrationGetNetworkMigrationMapperSegmentConstructRequest;
  };

  export class GetNetworkMigrationMapperSegmentConstructError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNetworkMigrationMapperSegmentConstructError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListImportFileEnrichmentsRequest = {
    body?: NetworkMigrationListImportFileEnrichmentsRequest;
  };

  export class ListImportFileEnrichmentsError extends ApiError {
    declare readonly payload: Declared<"validationException", ValidationException> | Undeclared;

    static readonly errors: ErrorDecoders<ListImportFileEnrichmentsError> = [
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListNetworkMigrationAnalysesRequest = {
    body?: NetworkMigrationListNetworkMigrationAnalysesRequest;
  };

  export class ListNetworkMigrationAnalysesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationAnalysesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListNetworkMigrationAnalysisResultsRequest = {
    body?: NetworkMigrationListNetworkMigrationAnalysisResultsRequest;
  };

  export class ListNetworkMigrationAnalysisResultsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationAnalysisResultsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListNetworkMigrationCodeGenerationSegmentsRequest = {
    body?: NetworkMigrationListNetworkMigrationCodeGenerationSegmentsRequest;
  };

  export class ListNetworkMigrationCodeGenerationSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationCodeGenerationSegmentsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListNetworkMigrationCodeGenerationsRequest = {
    body?: NetworkMigrationListNetworkMigrationCodeGenerationsRequest;
  };

  export class ListNetworkMigrationCodeGenerationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationCodeGenerationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListNetworkMigrationDefinitionsRequest = {
    body?: NetworkMigrationListNetworkMigrationDefinitionsRequest;
  };

  export class ListNetworkMigrationDefinitionsError extends ApiError {
    declare readonly payload: Declared<"accessDeniedException", AccessDeniedException> | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationDefinitionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
    ];
  }

  export type ListNetworkMigrationDeployedStacksRequest = {
    body?: NetworkMigrationListNetworkMigrationDeployedStacksRequest;
  };

  export class ListNetworkMigrationDeployedStacksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationDeployedStacksError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListNetworkMigrationDeploymentsRequest = {
    body?: NetworkMigrationListNetworkMigrationDeploymentsRequest;
  };

  export class ListNetworkMigrationDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationDeploymentsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListNetworkMigrationExecutionsRequest = {
    body?: NetworkMigrationListNetworkMigrationExecutionsRequest;
  };

  export class ListNetworkMigrationExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationExecutionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListNetworkMigrationMapperSegmentConstructsRequest = {
    body?: NetworkMigrationListNetworkMigrationMapperSegmentConstructsRequest;
  };

  export class ListNetworkMigrationMapperSegmentConstructsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationMapperSegmentConstructsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListNetworkMigrationMapperSegmentsRequest = {
    body?: NetworkMigrationListNetworkMigrationMapperSegmentsRequest;
  };

  export class ListNetworkMigrationMapperSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationMapperSegmentsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListNetworkMigrationMappingUpdatesRequest = {
    body?: NetworkMigrationListNetworkMigrationMappingUpdatesRequest;
  };

  export class ListNetworkMigrationMappingUpdatesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationMappingUpdatesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListNetworkMigrationMappingsRequest = {
    body?: NetworkMigrationListNetworkMigrationMappingsRequest;
  };

  export class ListNetworkMigrationMappingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkMigrationMappingsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartImportFileEnrichmentRequest = {
    body?: NetworkMigrationStartImportFileEnrichmentRequest;
  };

  export class StartImportFileEnrichmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartImportFileEnrichmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartNetworkMigrationAnalysisRequest = {
    body?: NetworkMigrationStartNetworkMigrationAnalysisRequest;
  };

  export class StartNetworkMigrationAnalysisError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartNetworkMigrationAnalysisError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartNetworkMigrationCodeGenerationRequest = {
    body?: NetworkMigrationStartNetworkMigrationCodeGenerationRequest;
  };

  export class StartNetworkMigrationCodeGenerationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartNetworkMigrationCodeGenerationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartNetworkMigrationDeploymentRequest = {
    body?: NetworkMigrationStartNetworkMigrationDeploymentRequest;
  };

  export class StartNetworkMigrationDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartNetworkMigrationDeploymentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartNetworkMigrationMappingRequest = {
    body?: NetworkMigrationStartNetworkMigrationMappingRequest;
  };

  export class StartNetworkMigrationMappingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartNetworkMigrationMappingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartNetworkMigrationMappingUpdateRequest = {
    body?: NetworkMigrationStartNetworkMigrationMappingUpdateRequest;
  };

  export class StartNetworkMigrationMappingUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartNetworkMigrationMappingUpdateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateNetworkMigrationDefinitionRequest = {
    body?: NetworkMigrationUpdateNetworkMigrationDefinitionRequest;
  };

  export class UpdateNetworkMigrationDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNetworkMigrationDefinitionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateNetworkMigrationMapperSegmentRequest = {
    body?: NetworkMigrationUpdateNetworkMigrationMapperSegmentRequest;
  };

  export class UpdateNetworkMigrationMapperSegmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNetworkMigrationMapperSegmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
