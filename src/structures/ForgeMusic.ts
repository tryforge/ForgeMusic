/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { Context, EventManager, ForgeClient, ForgeExtension } from "@tryforge/forgescript"
import { Guild, type GatewayIntentsString, type GuildTextBasedChannel } from "discord.js"
import {
    GuildQueueEvent,
    Player,
    type BaseExtractor,
    type GuildNodeCreateOptions,
    type GuildQueue,
    type PlayerInitOptions,
    type SearchOptions,
    type Track
} from "discord-player"
import type { ExtendedStates } from "../structures"
import type { QueueMetadata } from "../handlers"
import { MusicCommandManager, HandlerName } from "../managers"
import { description, version } from "../../package.json"
import { join } from "node:path"

/**
 * An extractor class, optionally followed by its options.
 * 
 * @example
 * ```ts
 * extractors: [SpotifyExtractor, [YoutubeiExtractor, { streamOptions: {} }]]
 * ```
 */
export type ExtractorEntry =
    typeof BaseExtractor<any> | readonly [extractor: typeof BaseExtractor<any>, options?: object]

/**
 * The events that can't be used with this extension.
 */
export const UNSUPPORTED_EVENTS = [
    GuildQueueEvent.VoiceStateUpdate,
    GuildQueueEvent.WillAutoPlay,
    GuildQueueEvent.WillPlayTrack,
] as const

export type UnsupportedGuildQueueEvent = (typeof UNSUPPORTED_EVENTS)[number]
export type SupportedGuildQueueEvent = Exclude<GuildQueueEvent, UnsupportedGuildQueueEvent>

function isUnsupported(event: GuildQueueEvent): event is UnsupportedGuildQueueEvent {
    return (UNSUPPORTED_EVENTS as readonly GuildQueueEvent[]).includes(event)
}

/**
 * Every event supported by this extension.
 */
export const AllEvents = Object.values(GuildQueueEvent).filter(
    (event): event is SupportedGuildQueueEvent => !isUnsupported(event)
)

/**
 * The events that must always be listened to, otherwise `discord-player` throws.
 */
const REQUIRED_EVENTS = [GuildQueueEvent.Error, GuildQueueEvent.PlayerError] as const

/**
 * The options used to configure the extension.
 */
export interface IForgeMusicOptions {
    /**
     * The events your commands can listen to, or `"all"` for every supported event.
     * {@link GuildQueueEvent.Error} and {@link GuildQueueEvent.PlayerError} are always listened to,
     * so you never need to add them.
     */
    events?: SupportedGuildQueueEvent[] | "all"

    /**
     * The extractors (audio providers) to register when the extension starts.
     * 
     * @example
     * [...DefaultExtractors, YoutubeiExtractor]
     */
    extractors?: ExtractorEntry[]

    /**
     * The options applied to every queue created by `$playTrack` and `$searchTrack`.
     */
    queueOptions?: Omit<GuildNodeCreateOptions<QueueMetadata>, "metadata">

    /**
     * The options passed straight to the {@link Player}.
     */
    playerOptions?: PlayerInitOptions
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
export class ForgeMusic extends ForgeExtension {
    public name = "forge.music"
    public description = description
    public version = version

    public targetVersions = [">=2.9.0"]
    public requiredIntents: GatewayIntentsString[] = ["GuildVoiceStates"]

    /**
     * The {@link Player} instance used by this extension.
     */
    public player!: Player
    /**
     * The command manager used by this extension.
     */
    public commands!: MusicCommandManager
    /**
     * Resolves once the extractors given in the options are registered.
     */
    public ready: Promise<void> = Promise.resolve()
    /**
     * The events this extension listens to.
     */
    public readonly events: SupportedGuildQueueEvent[]

    public constructor(private readonly options: IForgeMusicOptions = {}) {
        super()

        const requested: GuildQueueEvent[] = options.events === "all" ? AllEvents : (options.events ?? [])
        const invalid = requested.filter(isUnsupported)

        if (invalid.length) {
            throw new Error(`[${this.constructor.name}] Unsupported events: ${invalid.join(", ")}`)
        }

        this.events = [...new Set([...REQUIRED_EVENTS, ...requested as SupportedGuildQueueEvent[]])]
    }

    public init(client: ForgeClient) {
        client.music = this

        this.player = new Player(client, this.options.playerOptions)
        this.commands = new MusicCommandManager(client)

        this.load(this.nativesLocation)

        EventManager.load(HandlerName, this.eventsLocation)
        client.events.load(HandlerName, this.events)

        if (this.options.extractors?.length) {
            this.ready = this.addExtractors(...this.options.extractors)
                .then(() => this.logger.info("Extractors loaded successfully!"))
                .catch((error) => this.logger.error("Unable to load extractors:", error))
        }
    }

    /**
     * Registers extractors (audio providers) in the player.
     * @param entries The extractor entries to register.
     */
    public async addExtractors(...entries: ExtractorEntry[]) {
        for (const entry of entries) {
            const [extractor, options] = typeof entry === "function" ? [entry, undefined] : entry
            await this.player.extractors.register(extractor, options ?? {})
        }
    }

    /**
     * Returns the queue instance of a guild.
     * @param source The guild to pull queue from, or the context running the code.
     */
    public getQueue(source?: Guild | Context | null): GuildQueue<QueueMetadata> | null {
        if (source instanceof Context && source.queue) return source.queue
        const guild = source instanceof Guild ? source : source?.guild
        return guild ? (this.player.nodes.get<QueueMetadata>(guild) ?? null) : null
    }

    /**
     * Returns the current track of a guild queue.
     * @param source The guild to pull current track from, or the context running the code.
     */
    public getTrack(source?: Guild | Context | null): Track | null {
        if (source instanceof Context && source.track) return source.track
        return this.getQueue(source)?.currentTrack ?? null
    }

    /**
     * Returns the options used when creating a queue for a text channel.
     * @param channel The text channel to include.
     */
    public createQueueOptions(channel: GuildTextBasedChannel): GuildNodeCreateOptions<QueueMetadata> {
        return { ...this.options.queueOptions, metadata: { text: channel } }
    }

    /**
     * Returns the path to events folder.
     */
    private get eventsLocation() {
        return join(__dirname, "..", "events")
    }

    /**
     * Returns the path to native functions folder.
     */
    private get nativesLocation() {
        return join(__dirname, "..", "natives")
    }
}

declare module "@tryforge/forgescript" {
    interface Context {
        searchOptions: SearchOptions
        extendedStates?: ExtendedStates
        queue: GuildQueue<QueueMetadata> | null
        track: Track | null
        clearSearchOptions(): void
    }
    interface ForgeClient {
        /**
         * The instance of this extension.
         */
        music: ForgeMusic
    }
}