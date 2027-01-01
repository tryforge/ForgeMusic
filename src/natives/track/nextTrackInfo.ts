/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { TrackProperties, TrackProperty } from "../../properties/track"

export default new NativeFunction({
    name: "$nextTrackInfo",
    version: "2.0.0",
    description: "Returns information about the next track in queue",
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
            description: "The property of the track to return",
            rest: false,
            type: ArgType.Enum,
            enum: TrackProperty
        },
    ],
    output: [
        ArgType.Json,
        ArgType.Unknown
    ],
    execute(ctx, [guild, prop]) {
        const track = ctx.client.music.getQueue(guild ?? ctx)?.history.nextTrack
        if (!track) return this.success()

        if (!prop) return this.successJSON(track.toJSON(true))
        return this.success(TrackProperties[prop](track))
    },
})
