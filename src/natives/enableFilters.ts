/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { applyFilters } from "../utils/filters"
import { FFMPEGFilter } from "../utils/constants"

export default new NativeFunction({
    name: "$enableFilters",
    version: "1.0.0",
    description: "Enables the provided FFMPEG filters",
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
            description: "The filters to enable",
            required: true,
            rest: true,
            type: ArgType.Enum,
            enum: FFMPEGFilter,
        },
    ],
    async execute(ctx, [guild, filters]) {
        const queue = ctx.client.music.getQueue(guild)
        if (queue) await applyFilters(queue, filters, true)
        return this.success()
    },
})
