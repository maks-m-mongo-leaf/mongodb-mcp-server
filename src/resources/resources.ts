import { ConfigResource } from "./common/config.js";
import { DebugResource } from "./common/debug.js";
import { ExportedData } from "./common/exportedData.js";
import { ReplicaSetTemplateResource, ShardedTemplateResource } from "./atlas/clusterTemplate.js";

export const Resources = [
    ConfigResource,
    DebugResource,
    ExportedData,
    ReplicaSetTemplateResource,
    ShardedTemplateResource,
] as const;
