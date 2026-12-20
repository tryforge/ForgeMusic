/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$deleteQueue",
    version: "1.0.0",
    description: "Deletes the queue of a guild",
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
    execute(ctx, [guild]) {
        ctx.client.music.getQueue(guild ?? ctx.guild)?.delete()
        return this.success()
    },
})
