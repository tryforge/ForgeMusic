"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const discord_player_1 = require("discord-player");
const format_1 = require("../../utils/format");
exports.default = new forgescript_1.NativeFunction({
    name: "$searchTrack",
    version: "1.0.0",
    description: "Searches for tracks using the given query",
    aliases: ["$searchTracks"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "query",
            description: "The track name or URL to be searched",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "text",
            description: "The template of each result. Supports {position} and {track.*} placeholders",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "separator",
            description: "The separator to use for each result",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: ", ",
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
            name: "limit",
            description: "The maximum number of results to return",
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
        {
            name: "add to player",
            description: "Whether to add the results to the queue",
            rest: false,
            type: forgescript_1.ArgType.Boolean,
        },
        {
            name: "blocked extractors",
            description: "The list of extractors to block",
            type: forgescript_1.ArgType.String,
            required: false,
            rest: true,
        },
    ],
    async execute(ctx, [query, text, sep, engine, fallbackEngine, limit, addToPlayer, blocked]) {
        const music = ctx.client.music;
        await music.ready;
        const result = await music.player
            .search(query, {
            searchEngine: (engine || undefined),
            fallbackSearchEngine: fallbackEngine || undefined,
            blockExtractors: blocked.length ? blocked : undefined,
            requestedBy: ctx.user ?? undefined,
        })
            .catch(ctx.noop);
        const tracks = limit ? result?.tracks.slice(0, limit) : result?.tracks;
        if (!tracks?.length)
            return this.success();
        if (addToPlayer && ctx.guild) {
            const queue = ctx.client.music.getQueue(ctx) ??
                music.player.nodes.create(ctx.guild.id, music.createQueueOptions(ctx.channel));
            queue.addTrack(tracks);
        }
        return this.success((0, format_1.formatTracks)(tracks, text, sep ?? ", "));
    },
});
//# sourceMappingURL=searchTrack.js.map