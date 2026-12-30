/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, array, NativeFunction } from "@tryforge/forgescript"
import { FFMPEGFilter } from "../../types"

export default new NativeFunction({
    name: "$getDisabledFilters",
    version: "1.0.0",
    description: "Returns all disabled FFMPEG filters",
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
            name: "separator",
            description: "The separator to use for each filter",
            rest: false,
            type: ArgType.String,
            default: ", ",
        },
    ],
    output: array(FFMPEGFilter),
    execute(ctx, [guild, sep]) {
        const filters = ctx.client.music.getQueue(guild ?? ctx)?.filters.ffmpeg.getFiltersDisabled()
        const keys = Object.entries(FFMPEGFilter)

        return this.success(
            filters?.map((x) => keys.find(([, value]) => value === x)?.[0]).join(sep ?? ", ")
        )
    },
})
