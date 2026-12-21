"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$trackPosition",
    version: "2.0.0",
    description: "Returns the position of a queued track by its ID, returns -1 if not queued",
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
            name: "track ID",
            description: "The ID of the track to look for",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.String,
        },
    ],
    output: forgescript_1.ArgType.Number,
    execute(ctx, [guild, trackId]) {
        return this.success(ctx.client.music.getQueue(guild)?.node.getTrackPosition(trackId) ?? -1);
    },
});
//# sourceMappingURL=trackPosition.js.map