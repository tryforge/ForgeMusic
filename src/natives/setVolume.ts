/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$setVolume",
    version: "1.0.0",
    description: "Sets the volume of current queue, returns bool",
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
            name: "volume",
            description: "The volume to set",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
    ],
    output: ArgType.Boolean,
    execute(ctx, [guild, volume]) {
        return this.success(!!ctx.client.music.getQueue(guild)?.node.setVolume(volume))
    },
})
