import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  describeVcenterClientsResponseSchema,
  type DescribeVcenterClientsResponse,
} from "../models/describe-vcenter-clients-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  uninitializedAccountExceptionSchema,
  type UninitializedAccountException,
} from "../models/uninitialized-account-exception.js";
import type { Servers } from "../servers.js";

export class VcenterClients {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Vcenter Clients
   *
   * @remarks
   * Returns a list of the installed vCenter clients.
   *
   * @returns Success
   *
   * @throws {@link VcenterClients.DescribeVcenterClientsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonApplicationMigrationServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeVcenterClients(
    request: VcenterClients.DescribeVcenterClientsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeVcenterClientsResponse, VcenterClients.DescribeVcenterClientsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/DescribeVcenterClients"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeVcenterClientsResponseSchema },
        errorFactory: VcenterClients.DescribeVcenterClientsError,
      },
      options,
    );
  }
}

export namespace VcenterClients {
  export type DescribeVcenterClientsRequest = {
    /** Maximum results to be returned in DescribeVcenterClients. */
    maxResults?: number;
    /** Next pagination token to be provided for DescribeVcenterClients. */
    nextToken?: string;
  };

  export class DescribeVcenterClientsError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"uninitializedAccountException", UninitializedAccountException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeVcenterClientsError> = [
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
