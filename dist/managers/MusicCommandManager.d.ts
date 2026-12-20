import { BaseCommandManager } from "@tryforge/forgescript";
import type { GuildQueueEvent } from "discord-player";
/**
 * Handler name used to register the music events and commands.
 */
export declare const HandlerName = "ForgeMusicEvents";
/**
 * Stores the commands that run when a music event is emitted.
 */
export declare class MusicCommandManager extends BaseCommandManager<GuildQueueEvent> {
    handlerName: string;
}
//# sourceMappingURL=MusicCommandManager.d.ts.map