"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const track_1 = require("../../properties/track");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.Number,
        },
        {
            name: "property",
            description: "The property of the track to return",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: track_1.TrackProperty,
        },
    ],
    output: [
        forgescript_1.ArgType.Json,
        forgescript_1.ArgType.Unknown
    ],
    execute(ctx, [index, prop]) {
        const track = ctx.extendedStates?.tracks?.at(index);
        if (!track)
            return this.success();
        if (!prop)
            return this.successJSON(track.toJSON(true));
        return this.success(track_1.TrackProperties[prop](track));
    },
});
//# sourceMappingURL=eventTrackInfo.js.map