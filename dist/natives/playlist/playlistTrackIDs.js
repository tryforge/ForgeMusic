"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.Guild,
        },
        {
            name: "separator",
            description: "The separator to use for every id",
            rest: false,
            type: forgescript_1.ArgType.String,
        },
    ],
    output: (0, forgescript_1.array)(),
    execute(ctx, [guild, sep]) {
        return this.success(ctx.client.music.getTrack(guild ?? ctx)?.playlist?.tracks.map((x) => x.id).join(sep ?? ", "));
    },
});
//# sourceMappingURL=playlistTrackIDs.js.map