"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$swapTracks",
    version: "2.0.0",
    description: "Swaps two tracks in the queue",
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
            name: "first position",
            description: "The first position of the track to swap",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
        {
            name: "second position",
            description: "The second position of the track to swap",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
    ],
    execute(ctx, [guild, firstPos, secondPos]) {
        ctx.client.music.getQueue(guild)?.node.swap(firstPos, secondPos);
        return this.success();
    },
});
//# sourceMappingURL=swapTracks.js.map