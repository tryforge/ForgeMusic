/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DEFAULT_TEMPLATE, formatTracks } from "../utils/format"

export default new NativeFunction({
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
            type: ArgType.Guild,
        },
        {
            name: "index",
            description: "The index of the first track",
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "limit",
            description: "The amount of tracks to retrieve",
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "text",
            description: "The template of each track. Supports {position} and {track.*} placeholders",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "separator",
            description: "The separator to use for each result",
            rest: false,
            type: ArgType.String,
            default: ", ",
        },
    ],
    output: ArgType.String,
    execute(ctx, [guild, index, limit, text, sep]) {
        const queue = ctx.client.music.getQueue(guild ?? ctx.guild)
        if (!queue) return this.success()

        const start = index ?? 0
        const tracks = queue.history.tracks.data.slice(start, limit ? start + limit : undefined)

        return this.success(formatTracks(tracks, text || DEFAULT_TEMPLATE, sep ?? ", ", start))
    },
})
