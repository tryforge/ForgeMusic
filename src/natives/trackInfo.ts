/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

const KEY = "__forgeMusicTrack"

export default new NativeFunction({
    name: "$trackInfo",
    version: "1.0.0",
    description: "Returns information about the current track",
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
            name: "properties",
            description: "The track properties to be accessed",
            required: true,
            rest: true,
            type: ArgType.String,
        },
    ],
    output: ArgType.String,
    execute(ctx, [guild, properties]) {
        const queue = ctx.client.music.getQueue(guild)
        if (!queue?.currentTrack) return this.success()

        ctx.setEnvironmentKey(KEY, queue.currentTrack)
        const value = ctx.getEnvironmentKey(KEY, ...properties)
        ctx.deleteEnvironmentKey(KEY)

        return this.success(value)
    },
})
