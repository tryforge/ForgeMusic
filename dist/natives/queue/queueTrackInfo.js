"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const track_1 = require("../../properties/track");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.Guild,
        },
        {
            name: "position",
            description: "The position of the track",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
        {
            name: "property",
            description: "The property to return",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: track_1.TrackProperty,
        },
    ],
    output: [
        forgescript_1.ArgType.Json,
        forgescript_1.ArgType.Unknown
    ],
    execute(ctx, [guild, position, prop]) {
        const track = ctx.client.music.getQueue(guild)?.tracks.data[position];
        if (!track)
            return this.success();
        if (!prop)
            return this.successJSON(track.toJSON(true));
        return this.success(track_1.TrackProperties[prop](track));
    },
});
//# sourceMappingURL=queueTrackInfo.js.map