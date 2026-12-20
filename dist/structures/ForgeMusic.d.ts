import { ForgeClient, ForgeExtension } from "@tryforge/forgescript";
import type { GuildResolvable, GuildTextBasedChannel } from "discord.js";
import { GuildQueueEvent, Player, type BaseExtractor, type GuildNodeCreateOptions, type GuildQueue, type PlayerInitOptions, type Track } from "discord-player";
import type { ExtendedStates } from "../structures";
import type { QueueMetadata } from "../handlers";
import { MusicCommandManager } from "../managers";
/**
 * An extractor class, optionally followed by its options.
 * @example
 * ```ts
 * extractors: [SpotifyExtractor, [YoutubeiExtractor, { streamOptions: {} }]]
 * ```
 */
export type ExtractorEntry = typeof BaseExtractor<any> | readonly [extractor: typeof BaseExtractor<any>, options?: object];
export interface IForgeMusicOptions {
    /**
     * Events your commands can listen to, or `"all"` for every supported one.
     * `Error` and `PlayerError` are always listened to, so you never need to add them.
     */
    events?: GuildQueueEvent[] | "all";
    /**
     * Extractors (audio providers) to register when the extension starts.
     * @example [...DefaultExtractors, YoutubeiExtractor]
     */
    extractors?: ExtractorEntry[];
    /**
     * Options applied to every queue created by `$playTrack` and `$searchTrack`.
     */
    queueOptions?: Omit<GuildNodeCreateOptions<QueueMetadata>, "metadata">;
    /**
     * Options passed straight to the discord-player `Player`.
     */
    playerOptions?: PlayerInitOptions;
}
/**
 * Events that can't be used with this extension.
 */
export declare const UNSUPPORTED_EVENTS: readonly GuildQueueEvent[];
/**
 * Every event supported by this extension.
 */
export declare const AllEvents: GuildQueueEvent[];
/**
 * The entrypoint of the music system.
 * @example
 * ```ts
 * const music = new ForgeMusic({
 *     events: [GuildQueueEvent.PlayerStart],
 *     extractors: [...DefaultExtractors],
 * })
 * ```
 */
export declare class ForgeMusic extends ForgeExtension {
    private readonly options;
    name: string;
    description: string;
    version: string;
    /**
     * The discord-player instance used by the extension.
     */
    player: Player;
    /**
     * Stores the commands that run on music events.
     */
    commands: MusicCommandManager;
    /**
     * Resolves once the extractors given in the options are registered.
     */
    ready: Promise<void>;
    /**
     * The events this extension listens to.
     */
    readonly events: GuildQueueEvent[];
    constructor(options?: IForgeMusicOptions);
    init(client: ForgeClient): void;
    getQueue(guild?: GuildResolvable | null): GuildQueue<QueueMetadata> | null;
    /**
     * Registers extractors (audio providers) in the player.
     */
    addExtractors(...entries: ExtractorEntry[]): Promise<void>;
    /**
     * Returns the options used when creating a queue for a text channel.
     */
    createQueueOptions(channel: GuildTextBasedChannel): GuildNodeCreateOptions<QueueMetadata>;
    private get eventsLocation();
    private get nativesLocation();
}
declare module "@tryforge/forgescript" {
    interface Context {
        noop: (...args: any[]) => void;
        extendedStates?: ExtendedStates;
        queue: GuildQueue | null;
        track: Track | null;
    }
    interface ForgeClient {
        music: ForgeMusic;
    }
}
//# sourceMappingURL=ForgeMusic.d.ts.map