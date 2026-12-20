/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$pauseTrack",
    version: "1.0.0",
    description: "Pauses the current track, returns bool",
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
        return this.success(!!ctx.client.music.getQueue(guild ?? ctx.guild)?.node.pause())
    },
})
