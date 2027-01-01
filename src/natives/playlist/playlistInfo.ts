/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { PlaylistProperties, PlaylistProperty } from "../../properties/playlist"

export default new NativeFunction({
    name: "$playlistInfo",
    version: "2.0.0",
    description: "Returns information about the current playlist of a track",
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
        {
            name: "property",
            description: "The property of the playlist to return",
            rest: false,
            type: ArgType.Enum,
            enum: PlaylistProperty
        },
        {
            name: "separator",
            description: "The separator to use in case of array",
            rest: false,
            type: ArgType.String,
        },
    ],
    output: [
        ArgType.Json,
        ArgType.Unknown
    ],
    execute(ctx, [guild, prop, sep]) {
        const playlist = ctx.client.music.getTrack(guild ?? ctx)?.playlist
        if (!playlist) return this.success()

        if (!prop) return this.successJSON(playlist.toJSON())
        return this.success(PlaylistProperties[prop](playlist, sep))
    },
})
