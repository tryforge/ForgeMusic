import { AudioFilters, type GuildQueue } from "discord-player";
import type { FFMPEGFilter } from "./constants";
type FilterName = (typeof AudioFilters.names)[number];
export declare function resolveFilters(names: FFMPEGFilter[]): FilterName[];
export declare function applyFilters(queue: GuildQueue, names: FFMPEGFilter[], enable: boolean): Promise<void>;
export {};
//# sourceMappingURL=filters.d.ts.map