/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$removeTrack",
    version: "1.0.0",
    description: "Removes the track located at given position, returns bool",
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
            name: "position",
            description: "The position of the track to remove",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
    ],
    output: ArgType.Boolean,
    execute(ctx, [guild, position]) {
        return this.success(!!ctx.client.music.getQueue(guild)?.node.remove(position))
    },
})
