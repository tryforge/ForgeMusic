/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$resetEqualizer",
    version: "2.0.0",
    description: "Resets every equalizer band to its default gain, returns bool",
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
    execute(ctx, [guild]) {
        const equalizer = ctx.client.music.getQueue(guild ?? ctx.guild)?.filters.equalizer
        equalizer?.resetEQ()
        return this.success(!!equalizer)
    },
})
