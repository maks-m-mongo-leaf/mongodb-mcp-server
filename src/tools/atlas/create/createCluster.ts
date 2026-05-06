import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { type ToolArgs, type OperationType } from "../../tool.js";
import { AtlasToolBase } from "../atlasTool.js";
import type { ClusterDescription20240805 } from "../../../common/atlas/openapi.js";
import { ensureCurrentIpInAccessList } from "../../../common/atlas/accessListUtils.js";
import { AtlasArgs, zEJSON } from "../../args.js";

export class CreateClusterTool extends AtlasToolBase {
    static toolName = "atlas-create-cluster";
    public description =
        "POST /api/atlas/v2/groups/{groupId}/clusters. Body is a ClusterDescription20240805. " +
        "Reference bodies are exposed as resources `atlas://templates/cluster/replica-set` and `atlas://templates/cluster/sharded`. " +
        "M0 free clusters are limited to one per project; if the slot is full, delete the existing cluster with atlas-delete-cluster first.";
    static operationType: OperationType = "create";
    public argsShape = {
        projectId: AtlasArgs.projectId().describe("Atlas project ID to create the cluster in"),
        body: zEJSON().describe("ClusterDescription20240805 body (Atlas v2 schema)."),
    };

    protected async execute({ projectId, body }: ToolArgs<typeof this.argsShape>): Promise<CallToolResult> {
        await ensureCurrentIpInAccessList(this.apiClient, projectId);

        const cluster = await this.apiClient.createCluster({
            params: { path: { groupId: projectId } },
            body: body as unknown as ClusterDescription20240805,
        });

        return {
            content: [
                {
                    type: "text",
                    text: `Cluster "${cluster.name ?? "(unknown)"}" creation requested. Poll atlas-inspect-cluster until stateName is IDLE.`,
                },
            ],
        };
    }
}
