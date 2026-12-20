/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { QueueRepeatMode } from "discord-player"

export default new NativeFunction({
    name: "$setLoopMode",
    version: "1.0.0",
    description: "Sets the loop mode of current queue",
    aliases: ["$setRepeatMode"],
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
            name: "mode",
            description: "The loop mode to set",
            required: true,
            rest: false,
            type: ArgType.Enum,
            enum: QueueRepeatMode,
        },
    ],
    execute(ctx, [guild, mode]) {
        ctx.client.music.getQueue(guild)?.setRepeatMode(mode)
        return this.success()
    },
})
