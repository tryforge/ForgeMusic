/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { TrackProperties, TrackProperty } from "../../properties/track"

export default new NativeFunction({
    name: "$eventTrackInfo",
    version: "2.0.0",
    description: "Returns information about a track of a bulk add or remove event",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "index",
            description: "The position of the track, starting at 0",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "property",
            description: "The property of the track to return",
            rest: false,
            type: ArgType.Enum,
            enum: TrackProperty,
        },
    ],
    output: [
        ArgType.Json,
        ArgType.Unknown
    ],
    execute(ctx, [index, prop]) {
        const track = ctx.extendedStates?.tracks?.at(index)
        if (!track) return this.success()

        if (!prop) return this.successJSON(track.toJSON(true))
        return this.success(TrackProperties[prop](track))
    },
})
