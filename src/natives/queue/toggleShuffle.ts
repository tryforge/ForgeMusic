/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$toggleShuffle",
    version: "2.0.0",
    description: "Toggles the shuffle mode for this queue, returns bool",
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
            name: "dynamic",
            description: "Whether to shuffle the queue dynamically",
            rest: false,
            type: ArgType.Boolean,
            default: true
        },
    ],
    output: ArgType.Boolean,
    execute(ctx, [guild, dynamic]) {
        return this.success(!!ctx.client.music.getQueue(guild)?.toggleShuffle(dynamic ?? undefined))
    },
})
