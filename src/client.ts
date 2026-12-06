import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Applications } from "./resources/applications.js";
import { Exports } from "./resources/exports.js";
import { Jobs } from "./resources/jobs.js";
import { Launch } from "./resources/launch.js";
import { LifecycleHooks } from "./resources/lifecycle-hooks.js";
import { NetworkMigration } from "./resources/network-migration.js";
import { Operations } from "./resources/operations.js";
import { Replication } from "./resources/replication.js";
import { SourceServers } from "./resources/source-servers.js";
import { Tags } from "./resources/tags.js";
import { VcenterClients } from "./resources/vcenter-clients.js";
import { Waves } from "./resources/waves.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Application Migration Service. 8 operation(s).
 */
export class AmazonApplicationMigrationServiceClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #applications?: Applications;
  #exports?: Exports;
  #jobs?: Jobs;
  #launch?: Launch;
  #lifecycleHooks?: LifecycleHooks;
  #networkMigration?: NetworkMigration;
  #operations?: Operations;
  #replication?: Replication;
  #sourceServers?: SourceServers;
  #tags?: Tags;
  #vcenterClients?: VcenterClients;
  #waves?: Waves;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_APPLICATION_MIGRATION_SERVICE_LOG"),
      defaultHeaders: [
        {
          name: "User-Agent",
          value: "AmazonApplicationMigrationServiceClient/0.1.0 TypeScript",
          schema: s.string(),
        },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get applications(): Applications {
    return (this.#applications ??= new Applications(this.#rawClient, this.#servers, this.#auth));
  }

  get exports(): Exports {
    return (this.#exports ??= new Exports(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get launch(): Launch {
    return (this.#launch ??= new Launch(this.#rawClient, this.#servers, this.#auth));
  }

  get lifecycleHooks(): LifecycleHooks {
    return (this.#lifecycleHooks ??= new LifecycleHooks(this.#rawClient, this.#servers, this.#auth));
  }

  get networkMigration(): NetworkMigration {
    return (this.#networkMigration ??= new NetworkMigration(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get replication(): Replication {
    return (this.#replication ??= new Replication(this.#rawClient, this.#servers, this.#auth));
  }

  get sourceServers(): SourceServers {
    return (this.#sourceServers ??= new SourceServers(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get vcenterClients(): VcenterClients {
    return (this.#vcenterClients ??= new VcenterClients(this.#rawClient, this.#servers, this.#auth));
  }

  get waves(): Waves {
    return (this.#waves ??= new Waves(this.#rawClient, this.#servers, this.#auth));
  }
}
