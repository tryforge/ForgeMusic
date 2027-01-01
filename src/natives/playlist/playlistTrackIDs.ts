/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, array, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$playlistTrackIDs",
    version: "2.0.0",
    description: "Returns the track ids of the current playlist",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull queue from",
            rest: false,
            type: ArgType.Guild,
        },
        {
            name: "separator",
            description: "The separator to use for every id",
            rest: false,
            type: ArgType.String,
        },
    ],
    output: array<ArgType.String>(),
    execute(ctx, [guild, sep]) {
        return this.success(
            ctx.client.music.getTrack(guild ?? ctx)?.playlist?.tracks.map((x) => x.id).join(sep ?? ", ")
        )
    },
})
