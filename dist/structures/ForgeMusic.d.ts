import { Context, ForgeClient, ForgeExtension } from "@tryforge/forgescript";
import { Guild, type GatewayIntentsString, type GuildTextBasedChannel } from "discord.js";
import { GuildQueueEvent, Player, type BaseExtractor, type GuildNodeCreateOptions, type GuildQueue, type PlayerInitOptions, type SearchOptions, type Track } from "discord-player";
import type { ExtendedStates } from "../structures";
import type { QueueMetadata } from "../handlers";
import { MusicCommandManager } from "../managers";
/**
 * An extractor class, optionally followed by its options.
 *
 * @example
 * ```ts
 * extractors: [SpotifyExtractor, [YoutubeiExtractor, { streamOptions: {} }]]
 * ```
 */
export type ExtractorEntry = typeof BaseExtractor<any> | readonly [extractor: typeof BaseExtractor<any>, options?: object];
/**
 * The events that can't be used with this extension.
 */
export declare const UNSUPPORTED_EVENTS: readonly ["voiceStateUpdate", "willAutoPlay", "willPlayTrack"];
export type UnsupportedGuildQueueEvent = (typeof UNSUPPORTED_EVENTS)[number];
export type SupportedGuildQueueEvent = Exclude<GuildQueueEvent, UnsupportedGuildQueueEvent>;
/**
 * Every event supported by this extension.
 */
export declare const AllEvents: SupportedGuildQueueEvent[];
/**
 * The options used to configure the extension.
 */
export interface IForgeMusicOptions {
    /**
     * The events your commands can listen to, or `"all"` for every supported event.
     * {@link GuildQueueEvent.Error} and {@link GuildQueueEvent.PlayerError} are always listened to,
     * so you never need to add them.
     */
    events?: SupportedGuildQueueEvent[] | "all";
    /**
     * The extractors (audio providers) to register when the extension starts.
     *
     * @example
     * [...DefaultExtractors, YoutubeiExtractor]
     */
    extractors?: ExtractorEntry[];
    /**
     * The options applied to every queue created by `$playTrack` and `$searchTrack`.
     */
    queueOptions?: Omit<GuildNodeCreateOptions<QueueMetadata>, "metadata">;
    /**
     * The options passed straight to the {@link Player}.
     */
    playerOptions?: PlayerInitOptions;
}
/**
 * The entrypoint of the extension.
 *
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
    targetVersions: string[];
    requiredIntents: GatewayIntentsString[];
    /**
     * The {@link Player} instance used by this extension.
     */
    player: Player;
    /**
     * The command manager used by this extension.
     */
    commands: MusicCommandManager;
    /**
     * Resolves once the extractors given in the options are registered.
     */
    ready: Promise<void>;
    /**
     * The events this extension listens to.
     */
    readonly events: SupportedGuildQueueEvent[];
    constructor(options?: IForgeMusicOptions);
    init(client: ForgeClient): void;
    /**
     * Registers extractors (audio providers) in the player.
     * @param entries The extractor entries to register.
     */
    addExtractors(...entries: ExtractorEntry[]): Promise<void>;
    /**
     * Returns the queue instance of a guild.
     * @param source The guild to pull queue from, or the context running the code.
     */
    getQueue(source?: Guild | Context | null): GuildQueue<QueueMetadata> | null;
    /**
     * Returns the current track of a guild queue.
     * @param source The guild to pull current track from, or the context running the code.
     */
    getTrack(source?: Guild | Context | null): Track | null;
    /**
     * Returns the options used when creating a queue for a text channel.
     * @param channel The text channel to include.
     */
    createQueueOptions(channel: GuildTextBasedChannel): GuildNodeCreateOptions<QueueMetadata>;
    /**
     * Returns the path to events folder.
     */
    private get eventsLocation();
    /**
     * Returns the path to native functions folder.
     */
    private get nativesLocation();
}
declare module "@tryforge/forgescript" {
    interface Context {
        searchOptions: SearchOptions;
        extendedStates?: ExtendedStates;
        queue: GuildQueue<QueueMetadata> | null;
        track: Track | null;
        clearSearchOptions(): void;
    }
    interface ForgeClient {
        /**
         * The instance of this extension.
         */
        music: ForgeMusic;
    }
}
//# sourceMappingURL=ForgeMusic.d.ts.map