/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { FFMPEGFilter } from "../utils/constants"

export default new NativeFunction({
    name: "$isFilterEnabled",
    version: "1.0.0",
    description: "Checks whether the provided filter is enabled",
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
            name: "filter",
            description: "The filter to check",
            required: true,
            rest: false,
            type: ArgType.Enum,
            enum: FFMPEGFilter,
        },
    ],
    output: ArgType.Boolean,
    execute(ctx, [guild, filter]) {
        return this.success(!!ctx.client.music.getQueue(guild)?.filters.ffmpeg.isEnabled(filter))
    },
})
