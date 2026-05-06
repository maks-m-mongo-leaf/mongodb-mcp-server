import { ReactiveResource } from "../resource.js";
import type { Telemetry } from "../../telemetry/telemetry.js";
import type { Session, UserConfig } from "../../lib.js";

// Embedded copies of hackathon-examples/replica-set-request.json and
// hackathon-examples/sharded-request.json. Kept inline so the templates ship
// inside the published `dist` bundle (see package.json `files`).
const REPLICA_SET_TEMPLATE = {
    name: "example-replica-set",
    clusterType: "REPLICASET",
    terminationProtectionEnabled: false,
    replicationSpecs: [
        {
            zoneName: "Zone 1",
            regionConfigs: [
                {
                    providerName: "AWS",
                    regionName: "US_EAST_1",
                    priority: 7,
                    electableSpecs: { instanceSize: "M10", nodeCount: 3 },
                    autoScaling: {
                        compute: {
                            enabled: true,
                            scaleDownEnabled: true,
                            minInstanceSize: "M10",
                            maxInstanceSize: "M40",
                        },
                        diskGB: { enabled: true },
                    },
                },
            ],
        },
    ],
} as const;

const SHARDED_TEMPLATE = {
    name: "example-sharded",
    clusterType: "SHARDED",
    terminationProtectionEnabled: false,
    replicationSpecs: [
        {
            zoneName: "Zone 1",
            regionConfigs: [
                {
                    providerName: "AWS",
                    regionName: "US_EAST_1",
                    priority: 7,
                    electableSpecs: { instanceSize: "M30", nodeCount: 3 },
                    autoScaling: {
                        compute: {
                            enabled: true,
                            scaleDownEnabled: true,
                            minInstanceSize: "M30",
                            maxInstanceSize: "M60",
                        },
                        diskGB: { enabled: true },
                    },
                },
            ],
        },
        {
            zoneName: "Zone 1",
            regionConfigs: [
                {
                    providerName: "AWS",
                    regionName: "US_EAST_1",
                    priority: 7,
                    electableSpecs: { instanceSize: "M30", nodeCount: 3 },
                    autoScaling: {
                        compute: {
                            enabled: true,
                            scaleDownEnabled: true,
                            minInstanceSize: "M30",
                            maxInstanceSize: "M60",
                        },
                        diskGB: { enabled: true },
                    },
                },
            ],
        },
    ],
} as const;

abstract class ClusterTemplateResource extends ReactiveResource<string, readonly []> {
    reduce(): string {
        return this.current;
    }
    toOutput(): string {
        return this.current;
    }
}

export class ReplicaSetTemplateResource extends ClusterTemplateResource {
    constructor(session: Session, config: UserConfig, telemetry: Telemetry) {
        super({
            resourceConfiguration: {
                name: "atlas-cluster-template-replica-set",
                uri: "atlas://templates/cluster/replica-set",
                config: {
                    description:
                        "Reference ClusterDescription20240805 body for a single-region M10 replica-set with compute and disk autoscaling. Use as a starting point for atlas-create-cluster.",
                    mimeType: "application/json",
                },
            },
            options: { initial: JSON.stringify(REPLICA_SET_TEMPLATE, null, 2), events: [] },
            session,
            config,
            telemetry,
        });
    }
}

export class ShardedTemplateResource extends ClusterTemplateResource {
    constructor(session: Session, config: UserConfig, telemetry: Telemetry) {
        super({
            resourceConfiguration: {
                name: "atlas-cluster-template-sharded",
                uri: "atlas://templates/cluster/sharded",
                config: {
                    description:
                        "Reference ClusterDescription20240805 body for a 2-shard M30 SHARDED cluster (one replicationSpecs entry per shard). Use as a starting point for atlas-create-cluster.",
                    mimeType: "application/json",
                },
            },
            options: { initial: JSON.stringify(SHARDED_TEMPLATE, null, 2), events: [] },
            session,
            config,
            telemetry,
        });
    }
}
