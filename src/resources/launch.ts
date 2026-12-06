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
  createLaunchConfigurationTemplateRequestSchema,
  type CreateLaunchConfigurationTemplateRequest,
} from "../models/create-launch-configuration-template-request.js";
import {
  deleteLaunchConfigurationTemplateRequestSchema,
  type DeleteLaunchConfigurationTemplateRequest,
} from "../models/delete-launch-configuration-template-request.js";
import {
  describeLaunchConfigurationTemplatesRequestSchema,
  type DescribeLaunchConfigurationTemplatesRequest,
} from "../models/describe-launch-configuration-templates-request.js";
import {
  describeLaunchConfigurationTemplatesResponseSchema,
  type DescribeLaunchConfigurationTemplatesResponse,
} from "../models/describe-launch-configuration-templates-response.js";
import {
  getLaunchConfigurationRequestSchema,
  type GetLaunchConfigurationRequest,
} from "../models/get-launch-configuration-request.js";
import {
  launchConfigurationTemplateSchema,
  type LaunchConfigurationTemplate,
} from "../models/launch-configuration-template.js";
import { launchConfigurationSchema, type LaunchConfiguration } from "../models/launch-configuration.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  uninitializedAccountExceptionSchema,
  type UninitializedAccountException,
} from "../models/uninitialized-account-exception.js";
import {
  updateLaunchConfigurationRequestSchema,
  type UpdateLaunchConfigurationRequest,
} from "../models/update-launch-configuration-request.js";
import {
  updateLaunchConfigurationTemplateRequestSchema,
  type UpdateLaunchConfigurationTemplateRequest,
} from "../models/update-launch-configuration-template-request.js";
import type { Servers } from "../servers.js";

export class Launch {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Launch Configuration Template
   *
   * @remarks
   * Creates a new Launch Configuration Template.
   *
   * @returns Success
   *
   * @throws {@link Launch.CreateLaunchConfigurationTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createLaunchConfigurationTemplate(
    request: Launch.CreateLaunchConfigurationTemplateRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<LaunchConfigurationTemplate, Launch.CreateLaunchConfigurationTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/CreateLaunchConfigurationTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createLaunchConfigurationTemplateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: launchConfigurationTemplateSchema },
        errorFactory: Launch.CreateLaunchConfigurationTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Launch Configuration Template
   *
   * @remarks
   * Deletes a single Launch Configuration Template by ID.
   *
   * @returns Success
   *
   * @throws {@link Launch.DeleteLaunchConfigurationTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteLaunchConfigurationTemplate(
    request: Launch.DeleteLaunchConfigurationTemplateRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Launch.DeleteLaunchConfigurationTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeleteLaunchConfigurationTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteLaunchConfigurationTemplateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Launch.DeleteLaunchConfigurationTemplateError,
      },
      options,
    );
  }

  /**
   * Describe Launch Configuration Templates
   *
   * @remarks
   * Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs
   *
   * @returns Success
   *
   * @throws {@link Launch.DescribeLaunchConfigurationTemplatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeLaunchConfigurationTemplates(
    request: Launch.DescribeLaunchConfigurationTemplatesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeLaunchConfigurationTemplatesResponse,
    Launch.DescribeLaunchConfigurationTemplatesError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DescribeLaunchConfigurationTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeLaunchConfigurationTemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeLaunchConfigurationTemplatesResponseSchema },
        errorFactory: Launch.DescribeLaunchConfigurationTemplatesError,
      },
      options,
    );
  }

  /**
   * Get Launch Configuration
   *
   * @remarks
   * Lists all LaunchConfigurations available, filtered by Source Server IDs.
   *
   * @returns Success
   *
   * @throws {@link Launch.GetLaunchConfigurationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getLaunchConfiguration(
    request: Launch.GetLaunchConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<LaunchConfiguration, Launch.GetLaunchConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/GetLaunchConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getLaunchConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: launchConfigurationSchema },
        errorFactory: Launch.GetLaunchConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Launch Configuration
   *
   * @remarks
   * Updates multiple LaunchConfigurations by Source Server ID. bootMode valid values are
   * LEGACY_BIOS | UEFI | USE_SOURCE
   *
   * @returns Success
   *
   * @throws {@link Launch.UpdateLaunchConfigurationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateLaunchConfiguration(
    request: Launch.UpdateLaunchConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<LaunchConfiguration, Launch.UpdateLaunchConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateLaunchConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateLaunchConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: launchConfigurationSchema },
        errorFactory: Launch.UpdateLaunchConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Launch Configuration Template
   *
   * @remarks
   * Updates an existing Launch Configuration Template by ID.
   *
   * @returns Success
   *
   * @throws {@link Launch.UpdateLaunchConfigurationTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateLaunchConfigurationTemplate(
    request: Launch.UpdateLaunchConfigurationTemplateRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<LaunchConfigurationTemplate, Launch.UpdateLaunchConfigurationTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateLaunchConfigurationTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateLaunchConfigurationTemplateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: launchConfigurationTemplateSchema },
        errorFactory: Launch.UpdateLaunchConfigurationTemplateError,
      },
      options,
    );
  }
}

export namespace Launch {
  export type CreateLaunchConfigurationTemplateRequestParams = {
    body?: CreateLaunchConfigurationTemplateRequest;
  };

  export class CreateLaunchConfigurationTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLaunchConfigurationTemplateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type DeleteLaunchConfigurationTemplateRequestParams = {
    body?: DeleteLaunchConfigurationTemplateRequest;
  };

  export class DeleteLaunchConfigurationTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLaunchConfigurationTemplateError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type DescribeLaunchConfigurationTemplatesRequestParams = {
    body?: DescribeLaunchConfigurationTemplatesRequest;
  };

  export class DescribeLaunchConfigurationTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLaunchConfigurationTemplatesError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type GetLaunchConfigurationRequestParams = {
    body?: GetLaunchConfigurationRequest;
  };

  export class GetLaunchConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLaunchConfigurationError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type UpdateLaunchConfigurationRequestParams = {
    body?: UpdateLaunchConfigurationRequest;
  };

  export class UpdateLaunchConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLaunchConfigurationError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }

  export type UpdateLaunchConfigurationTemplateRequestParams = {
    body?: UpdateLaunchConfigurationTemplateRequest;
  };

  export class UpdateLaunchConfigurationTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLaunchConfigurationTemplateError> = [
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
      {
        on: 400,
        kind: "uninitializedAccountException",
        decode: { kind: "json", schema: uninitializedAccountExceptionSchema },
      },
    ];
  }
}
