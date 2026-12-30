/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$setQueueMaxSize",
    version: "2.0.0",
    description: "Sets the max size for a queue",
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
            name: "size",
            description: "The size to set",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
    ],
    execute(ctx, [guild, size]) {
        ctx.client.music.getQueue(guild)?.setMaxSize(size)
        return this.success()
    },
})
