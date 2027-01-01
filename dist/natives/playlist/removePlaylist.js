"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$removePlaylist",
    version: "2.0.0",
    description: "Removes all queued tracks of a playlist from current queue, returns amount removed",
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
            name: "playlist URL",
            description: "The URL of the playlist to remove",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.String,
        },
    ],
    output: forgescript_1.ArgType.Number,
    execute(ctx, [guild, url]) {
        const queue = ctx.client.music.getQueue(guild);
        if (!queue)
            return this.success(0);
        const positions = queue.tracks.data.flatMap((track, i) => (track.playlist?.url === url ? [i] : []));
        for (const position of positions.reverse())
            queue.node.remove(position);
        return this.success(positions.length);
    },
});
//# sourceMappingURL=removePlaylist.js.map