/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$queueChannelID",
    version: "2.0.0",
    description: "Returns the text channel ID of the queue",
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
    output: ArgType.Channel,
    execute(ctx, [guild]) {
        return this.success(ctx.client.music.getQueue(guild ?? ctx)?.metadata.text.id)
    },
})
