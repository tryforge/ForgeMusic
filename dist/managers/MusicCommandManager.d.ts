import { BaseCommandManager } from "@tryforge/forgescript";
import type { GuildQueueEvent } from "discord-player";
/**
 * The handler name used to register the music events and commands.
 */
export declare const HandlerName = "ForgeMusicEvents";
/**
 * The command manager used by this extension.
 */
export declare class MusicCommandManager extends BaseCommandManager<GuildQueueEvent> {
    handlerName: string;
}
//# sourceMappingURL=MusicCommandManager.d.ts.map