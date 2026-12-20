import { BaseEventHandler, ForgeClient } from "@tryforge/forgescript";
import { GuildQueueEvent, type GuildQueueEvents } from "discord-player";
import type { GuildTextBasedChannel } from "discord.js";
/**
 * Metadata attached to every queue created by this extension.
 */
export interface QueueMetadata {
    /**
     * The text channel where the command was called.
     */
    text: GuildTextBasedChannel;
}
/**
 * Parameters of every music event, keyed by event name.
 */
export type TypedGuildQueueEvents = {
    [K in GuildQueueEvent]: Parameters<GuildQueueEvents<QueueMetadata>[K]>;
};
/**
 * Event handler that binds a ForgeScript listener to the music player.
 */
export declare class MusicEventHandler<Events extends TypedGuildQueueEvents = TypedGuildQueueEvents, Names extends keyof Events = keyof Events> extends BaseEventHandler<Events, Names> {
    register(client: ForgeClient): void;
}
//# sourceMappingURL=MusicEventHandler.d.ts.map