/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$removeUserTracks",
    version: "2.0.0",
    description: "Removes the tracks requested by a user, returns amount removed",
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
            name: "user ID",
            description: "The requester to remove tracks from",
            required: true,
            rest: false,
            type: ArgType.User,
        },
    ],
    output: ArgType.Number,
    execute(ctx, [guild, user]) {
        const queue = ctx.client.music.getQueue(guild)
        if (!queue) return this.success(0)

        const positions = queue.tracks.data.flatMap((track, i) => (track.requestedBy?.id === user.id ? [i] : []))
        for (const position of positions.reverse()) queue.node.remove(position)

        return this.success(positions.length)
    },
})
