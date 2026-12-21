import { BaseEventHandler, ForgeClient } from "@tryforge/forgescript";
import { GuildQueueEvent, type GuildQueueEvents } from "discord-player";
import type { GuildTextBasedChannel } from "discord.js";
/**
 * The metadata attached to every queue created by this extension.
 */
export interface QueueMetadata {
    /**
     * The text channel where the command was called.
     */
    text: GuildTextBasedChannel;
}
/**
 * The parameters of every music event.
 */
export type TypedGuildQueueEvents = {
    [K in GuildQueueEvent]: Parameters<GuildQueueEvents<QueueMetadata>[K]>;
};
/**
 * The event handler used by this extension.
 */
export declare class MusicEventHandler<Events extends TypedGuildQueueEvents = TypedGuildQueueEvents, Names extends keyof Events = keyof Events> extends BaseEventHandler<Events, Names> {
    register(client: ForgeClient): void;
}
//# sourceMappingURL=MusicEventHandler.d.ts.map