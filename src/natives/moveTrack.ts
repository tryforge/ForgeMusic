/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$moveTrack",
    version: "1.0.0",
    description: "Moves a track to a new position",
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
            description: "The position of the track to move",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "new position",
            description: "The new position for the track",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
    ],
    execute(ctx, [guild, position, newPosition]) {
        const queue = ctx.client.music.getQueue(guild)
        if (!queue) return this.success()

        const track = queue.node.remove(position)
        if (!track) return this.customError("No track found at that position.")

        queue.node.insert(track, newPosition)
        return this.success()
    },
})
