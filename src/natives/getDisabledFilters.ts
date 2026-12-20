/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, array, NativeFunction } from "@tryforge/forgescript"
import { FFMPEGFilter } from "../utils/constants"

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
        return this.success(
            ctx.client.music.getQueue(guild ?? ctx.guild)?.filters.ffmpeg.getFiltersDisabled().join(sep ?? ", ")
        )
    },
})
