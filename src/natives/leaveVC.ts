/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$leaveVC",
    version: "1.0.0",
    description: "Destroys the current voice connection",
    aliases: ["$leaveVoiceChannel"],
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
        ctx.client.music.getQueue(guild ?? ctx.guild)?.connection?.destroy()
        return this.success()
    },
})
