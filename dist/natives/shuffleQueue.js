"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$shuffleQueue",
    version: "1.0.0",
    description: "Shuffles the queue when current track ends, returns bool. Does not mutate the queue unlike $shuffleTracks",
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
    output: forgescript_1.ArgType.Boolean,
    execute(ctx, [guild]) {
        return this.success(!!ctx.client.music.getQueue(guild ?? ctx.guild)?.enableShuffle(true));
    },
});
//# sourceMappingURL=shuffleQueue.js.map