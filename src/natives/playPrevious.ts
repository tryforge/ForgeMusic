/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$playPrevious",
    version: "1.0.0",
    description: "Plays the previous track of the queue history, returns bool",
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
    async execute(ctx, [guild]) {
        return this.success(!!(
            await ctx.client.music.getQueue(guild ?? ctx.guild)?.history.previous().then(() => true).catch(ctx.noop)
        ))
    },
})
