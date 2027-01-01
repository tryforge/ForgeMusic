"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$removeDuplicates",
    version: "2.0.0",
    description: "Removes duplicate tracks by URL, returns amount removed",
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
    ],
    output: forgescript_1.ArgType.Number,
    execute(ctx, [guild]) {
        const queue = ctx.client.music.getQueue(guild ?? ctx);
        if (!queue)
            return this.success(0);
        const seen = new Set();
        if (queue.currentTrack)
            seen.add(queue.currentTrack.url);
        const positions = queue.tracks.data.flatMap((track, i) => (seen.has(track.url) || !seen.add(track.url) ? [i] : []));
        for (const position of positions.reverse())
            queue.node.remove(position);
        return this.success(positions.length);
    },
});
//# sourceMappingURL=removeDuplicates.js.map