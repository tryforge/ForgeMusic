/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$trackRequesterID",
    version: "2.0.0",
    description: "Returns the id of the user who requested current track",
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
    output: ArgType.User,
    execute(ctx, [guild]) {
        return this.success(ctx.client.music.getTrack(guild ?? ctx)?.requestedBy?.id)
    },
})
