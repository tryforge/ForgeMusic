/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$seekTrack",
    version: "1.0.0",
    description: "Seeks the current track to given time, returns bool",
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
            name: "duration",
            description: "The time to seek to",
            required: true,
            rest: false,
            type: ArgType.Time,
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [guild, duration]) {
        return this.success(!!(await ctx.client.music.getQueue(guild)?.node.seek(duration).catch(ctx.noop)))
    },
})
