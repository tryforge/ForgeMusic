"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForgeMusic = exports.AllEvents = exports.UNSUPPORTED_EVENTS = void 0;
const forgescript_1 = require("@tryforge/forgescript");
const discord_js_1 = require("discord.js");
const discord_player_1 = require("discord-player");
const managers_1 = require("../managers");
const package_json_1 = require("../../package.json");
const node_path_1 = require("node:path");
/**
 * The events that can't be used with this extension.
 */
exports.UNSUPPORTED_EVENTS = [
    discord_player_1.GuildQueueEvent.VoiceStateUpdate,
    discord_player_1.GuildQueueEvent.WillAutoPlay,
    discord_player_1.GuildQueueEvent.WillPlayTrack,
];
function isUnsupported(event) {
    return exports.UNSUPPORTED_EVENTS.includes(event);
}
/**
 * Every event supported by this extension.
 */
exports.AllEvents = Object.values(discord_player_1.GuildQueueEvent).filter((event) => !isUnsupported(event));
/**
 * The events that must always be listened to, otherwise `discord-player` throws.
 */
const REQUIRED_EVENTS = [discord_player_1.GuildQueueEvent.Error, discord_player_1.GuildQueueEvent.PlayerError];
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
class ForgeMusic extends forgescript_1.ForgeExtension {
    options;
    name = "forge.music";
    description = package_json_1.description;
    version = package_json_1.version;
    targetVersions = [">=2.9.0"];
    requiredIntents = ["GuildVoiceStates"];
    /**
     * The {@link Player} instance used by this extension.
     */
    player;
    /**
     * The command manager used by this extension.
     */
    commands;
    /**
     * Resolves once the extractors given in the options are registered.
     */
    ready = Promise.resolve();
    /**
     * The events this extension listens to.
     */
    events;
    constructor(options = {}) {
        super();
        this.options = options;
        const requested = options.events === "all" ? exports.AllEvents : (options.events ?? []);
        const invalid = requested.filter(isUnsupported);
        if (invalid.length) {
            throw new Error(`[${this.constructor.name}] Unsupported events: ${invalid.join(", ")}`);
        }
        this.events = [...new Set([...REQUIRED_EVENTS, ...requested])];
    }
    init(client) {
        client.music = this;
        this.player = new discord_player_1.Player(client, this.options.playerOptions);
        this.commands = new managers_1.MusicCommandManager(client);
        this.load(this.nativesLocation);
        forgescript_1.EventManager.load(managers_1.HandlerName, this.eventsLocation);
        client.events.load(managers_1.HandlerName, this.events);
        if (this.options.extractors?.length) {
            this.ready = this.addExtractors(...this.options.extractors)
                .then(() => this.logger.info("Extractors loaded successfully!"))
                .catch((error) => this.logger.error("Unable to load extractors:", error));
        }
    }
    /**
     * Registers extractors (audio providers) in the player.
     * @param entries The extractor entries to register.
     */
    async addExtractors(...entries) {
        for (const entry of entries) {
            const [extractor, options] = typeof entry === "function" ? [entry, undefined] : entry;
            await this.player.extractors.register(extractor, options ?? {});
        }
    }
    /**
     * Returns the queue instance of a guild.
     * @param source The guild to pull queue from, or the context running the code.
     */
    getQueue(source) {
        if (source instanceof forgescript_1.Context && source.queue)
            return source.queue;
        const guild = source instanceof discord_js_1.Guild ? source : source?.guild;
        return guild ? (this.player.nodes.get(guild) ?? null) : null;
    }
    /**
     * Returns the current track of a guild queue.
     * @param source The guild to pull current track from, or the context running the code.
     */
    getTrack(source) {
        if (source instanceof forgescript_1.Context && source.track)
            return source.track;
        return this.getQueue(source)?.currentTrack ?? null;
    }
    /**
     * Returns the options used when creating a queue for a text channel.
     * @param channel The text channel to include.
     */
    createQueueOptions(channel) {
        return { ...this.options.queueOptions, metadata: { text: channel } };
    }
    /**
     * Returns the path to events folder.
     */
    get eventsLocation() {
        return (0, node_path_1.join)(__dirname, "..", "events");
    }
    /**
     * Returns the path to native functions folder.
     */
    get nativesLocation() {
        return (0, node_path_1.join)(__dirname, "..", "natives");
    }
}
exports.ForgeMusic = ForgeMusic;
//# sourceMappingURL=ForgeMusic.js.map