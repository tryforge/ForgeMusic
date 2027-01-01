"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const playlist_1 = require("../../properties/playlist");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.Guild,
        },
        {
            name: "property",
            description: "The property of the playlist to return",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: playlist_1.PlaylistProperty
        },
        {
            name: "separator",
            description: "The separator to use in case of array",
            rest: false,
            type: forgescript_1.ArgType.String,
        },
    ],
    output: [
        forgescript_1.ArgType.Json,
        forgescript_1.ArgType.Unknown
    ],
    execute(ctx, [guild, prop, sep]) {
        const playlist = ctx.client.music.getTrack(guild ?? ctx)?.playlist;
        if (!playlist)
            return this.success();
        if (!prop)
            return this.successJSON(playlist.toJSON());
        return this.success(playlist_1.PlaylistProperties[prop](playlist, sep));
    },
});
//# sourceMappingURL=playlistInfo.js.map