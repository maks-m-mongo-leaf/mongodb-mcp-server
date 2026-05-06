import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { type ToolArgs, type OperationType } from "../../tool.js";
import { AtlasToolBase } from "../atlasTool.js";
import type { ClusterDescription20240805 } from "../../../common/atlas/openapi.js";
import { AtlasArgs, zEJSON } from "../../args.js";

export class UpdateClusterTool extends AtlasToolBase {
    static toolName = "atlas-update-cluster";
    public description =
        "PATCH /api/atlas/v2/groups/{groupId}/clusters/{clusterName}. Body is a partial ClusterDescription20240805; " +
        "only fields present are changed. Use `{ paused: true|false }` to pause/resume.";
    static operationType: OperationType = "update";
    public argsShape = {
        projectId: AtlasArgs.projectId().describe("Atlas project ID containing the cluster"),
        clusterName: AtlasArgs.clusterName().describe("Name of the cluster to update"),
        body: zEJSON().describe("Partial ClusterDescription20240805 with the fields to change."),
    };

    protected async execute({
        projectId,
        clusterName,
        body,
    }: ToolArgs<typeof this.argsShape>): Promise<CallToolResult> {
        await this.apiClient.updateCluster(
            projectId,
            clusterName,
            body as unknown as Partial<ClusterDescription20240805>
        );

        return {
            content: [
                {
                    type: "text",
                    text: `Update requested for cluster "${clusterName}". Poll atlas-inspect-cluster to observe stateName.`,
                },
            ],
        };
    }
}
