"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const format_1 = require("../utils/format");
exports.default = new forgescript_1.NativeFunction({
    name: "$queueHistory",
    version: "1.0.0",
    description: "Returns the played tracks using a text template",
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
            name: "index",
            description: "The index of the first track",
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
        {
            name: "limit",
            description: "The amount of tracks to retrieve",
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
        {
            name: "text",
            description: "The template of each track. Supports {position} and {track.*} placeholders",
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
    ],
    output: forgescript_1.ArgType.String,
    execute(ctx, [guild, index, limit, text, sep]) {
        const queue = ctx.client.music.getQueue(guild ?? ctx.guild);
        if (!queue)
            return this.success();
        const start = index ?? 0;
        const tracks = queue.history.tracks.data.slice(start, limit ? start + limit : undefined);
        return this.success((0, format_1.formatTracks)(tracks, text || format_1.DEFAULT_TEMPLATE, sep ?? ", ", start));
    },
});
//# sourceMappingURL=queueHistory.js.map