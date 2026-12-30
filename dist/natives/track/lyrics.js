"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$lyrics",
    version: "2.0.0",
    description: "Returns the lyrics of a query or current track. Returns nothing for instrumentals or when none are found",
    aliases: ["$trackLyrics"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull queue from",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Guild,
        },
        {
            name: "query",
            description: "The song to search lyrics for, defaults to current track",
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "limit",
            description: "The maximum amount of characters to return",
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
    ],
    output: forgescript_1.ArgType.String,
    async execute(ctx, [guild, query, limit]) {
        const music = ctx.client.music;
        const track = music.getTrack(guild ?? ctx);
        const params = query
            ? { q: query }
            : track
                ? { trackName: track.title, artistName: track.author }
                : null;
        if (!params)
            return this.success();
        const results = await music.player.lyrics.search(params).catch(ctx.noop) ?? [];
        const lyrics = results.find((result) => !result.instrumental && result.plainLyrics)?.plainLyrics;
        return this.success(limit && limit > 0 ? lyrics?.slice(0, limit) : lyrics);
    },
});
//# sourceMappingURL=lyrics.js.map