"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const discord_player_1 = require("discord-player");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.Channel,
            check: (i) => i.isVoiceBased(),
        },
        {
            name: "query",
            description: "The track name or URL to be searched",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "engine",
            description: "The search engine. Can be an extractor identifier (e.g. ext:name)",
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "fallback",
            description: "The fallback search engine to use",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: discord_player_1.QueryType,
        },
        {
            name: "blocked extractors",
            description: "The list of extractors to block",
            type: forgescript_1.ArgType.String,
            required: false,
            rest: true,
        },
    ],
    output: forgescript_1.ArgType.Boolean,
    async execute(ctx, [voice, query, engine, fallbackEngine, blocked]) {
        const music = ctx.client.music;
        try {
            await music.player.play(voice, query, {
                nodeOptions: music.createQueueOptions(ctx.channel),
                searchEngine: (engine || undefined),
                fallbackSearchEngine: fallbackEngine || undefined,
                blockExtractors: blocked.length ? blocked : undefined,
                connectionOptions: { daveEncryption: false },
                requestedBy: ctx.user ?? undefined,
            });
            return this.success(true);
        }
        catch (error) {
            ctx.noop(error);
            return this.success(false);
        }
    },
});
//# sourceMappingURL=playTrack.js.map