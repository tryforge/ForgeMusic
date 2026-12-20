/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$trackDuration",
    version: "1.0.0",
    description: "Returns the total duration of the current track in milliseconds",
    aliases: ["$currentTrackTotalDuration"],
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
        return this.success(
            ctx.client.music.getQueue(guild ?? ctx.guild)?.currentTrack?.durationMS ?? 0
        )
    },
})
