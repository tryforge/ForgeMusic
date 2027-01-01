/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$trackElapsedTime",
    version: "1.0.0",
    description: "Returns the elapsed time of the current track in milliseconds",
    aliases: ["$playerElapsedTime"],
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
    output: ArgType.Number,
    execute(ctx, [guild]) {
        return this.success(ctx.client.music.getQueue(guild ?? ctx)?.node.playbackTime ?? 0)
    },
})
