/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { FFMPEGFilter } from "../../types"

export default new NativeFunction({
    name: "$toggleFilters",
    version: "1.0.0",
    description: "Toggles the provided FFMPEG filters, returns bool",
    brackets: true,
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
            name: "filters",
            description: "The filters to toggle",
            required: true,
            rest: true,
            type: ArgType.Enum,
            enum: FFMPEGFilter,
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [guild, filters]) {
        return this.success(!!(
            await ctx.client.music.getQueue(guild)?.filters.ffmpeg.toggle(filters).catch(ctx.noop)
        ))
    },
})
