/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { TrackProperties, TrackProperty } from "../../properties/track"

export default new NativeFunction({
    name: "$queueTrackInfo",
    version: "2.0.0",
    description: "Returns information about a queued track",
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
            description: "The position of the track",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "property",
            description: "The property to return",
            rest: false,
            type: ArgType.Enum,
            enum: TrackProperty,
        },
    ],
    output: [
        ArgType.Json,
        ArgType.Unknown
    ],
    execute(ctx, [guild, position, prop]) {
        const track = ctx.client.music.getQueue(guild)?.tracks.data[position]
        if (!track) return this.success()

        if (!prop) return this.successJSON(track.toJSON(true))
        return this.success(TrackProperties[prop](track))
    },
})
