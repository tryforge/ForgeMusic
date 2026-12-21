/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$clearFilters",
    version: "2.0.0",
    description: "Disables every enabled FFMPEG filter at once, returns bool",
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
    ],
    output: ArgType.Boolean,
    async execute(ctx, [guild]) {
        return this.success(
            !!(await ctx.client.music.getQueue(guild ?? ctx.guild)?.filters.ffmpeg.setFilters(false).catch(ctx.noop))
        )
    },
})
