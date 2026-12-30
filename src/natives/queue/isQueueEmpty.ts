/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$isQueueEmpty",
    version: "2.0.0",
    description: "Returns whether the queue is empty",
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
        const queue = ctx.client.music.getQueue(guild ?? ctx)
        return this.success(queue ? queue.isEmpty() : true)
    },
})
