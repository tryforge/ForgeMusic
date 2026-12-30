/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$jumpTo",
    version: "2.0.0",
    description:
        "Jumps to a specific track on the queue, keeping the tracks before it. Unlike $skipTo, nothing is removed",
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
            description: "The position of the track to play",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
    ],
    output: ArgType.Boolean,
    execute(ctx, [guild, position]) {
        return this.success(!!ctx.client.music.getQueue(guild)?.node.jump(position))
    },
})
