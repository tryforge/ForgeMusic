/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$trackProgressBar",
    version: "2.0.0",
    description: "Creates a progress bar for current track progress",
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
    output: ArgType.String,
    execute(ctx, [guild]) {
        return this.success(ctx.client.music.getQueue(guild ?? ctx.guild)?.node.createProgressBar())
    },
})
