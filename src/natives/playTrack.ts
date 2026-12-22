/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, GuildTextBasedChannel, VoiceBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { QueryType, type SearchQueryType } from "discord-player"

export default new NativeFunction({
    name: "$playTrack",
    version: "1.0.0",
    description: "Plays a track by query, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The voice channel to play the track on",
            required: true,
            rest: false,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isVoiceBased(),
        },
        {
            name: "query",
            description: "The track name or URL to be searched",
            required: true,
            rest: false,
            type: ArgType.String,
        },
        {
            name: "engine",
            description: "The search engine. Can be an extractor identifier (e.g. ext:name)",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "fallback",
            description: "The fallback search engine to use",
            rest: false,
            type: ArgType.Enum,
            enum: QueryType,
        },
        {
            name: "blocked extractors",
            description: "The list of extractors to block",
            type: ArgType.String,
            required: false,
            rest: true,
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [voice, query, engine, fallbackEngine, blocked]) {
        const music = ctx.client.music

        try {
            await music.player.play(voice as VoiceBasedChannel, query, {
                nodeOptions: music.createQueueOptions(ctx.channel as GuildTextBasedChannel),
                searchEngine: (engine || undefined) as SearchQueryType | `ext:${string}` | undefined,
                fallbackSearchEngine: fallbackEngine || undefined,
                blockExtractors: blocked.length ? blocked : undefined,
                connectionOptions: { daveEncryption: false },
                requestedBy: ctx.user ?? undefined,
            })
            return this.success(true)
        } catch (error) {
            ctx.noop(error)
            return this.success(false)
        }
    },
})
