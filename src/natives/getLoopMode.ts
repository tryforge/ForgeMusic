/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { QueueRepeatMode } from "discord-player"

export default new NativeFunction({
    name: "$getLoopMode",
    version: "1.0.0",
    description: "Returns the current loop mode",
    aliases: ["$getRepeatMode"],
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
    output: QueueRepeatMode,
    execute(ctx, [guild]) {
        const queue = ctx.client.music.getQueue(guild ?? ctx.guild)
        if (!queue) return this.success()

        const [mode] = Object.entries(QueueRepeatMode).find(([, value]) => value === queue.repeatMode) ?? []

        return this.success(mode)
    },
})
