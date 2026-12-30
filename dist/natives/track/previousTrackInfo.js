"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const track_1 = require("../../properties/track");
exports.default = new forgescript_1.NativeFunction({
    name: "$previousTrackInfo",
    version: "2.0.0",
    description: "Returns information about the previous track in queue history",
    brackets: false,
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
            name: "property",
            description: "The property of the track to return",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: track_1.TrackProperty
        },
    ],
    output: [
        forgescript_1.ArgType.Json,
        forgescript_1.ArgType.Unknown
    ],
    execute(ctx, [guild, prop]) {
        const track = ctx.client.music.getQueue(guild ?? ctx)?.history.previousTrack;
        if (!track)
            return this.success();
        if (!prop)
            return this.successJSON(track.toJSON(true));
        return this.success(track_1.TrackProperties[prop](track));
    },
});
//# sourceMappingURL=previousTrackInfo.js.map