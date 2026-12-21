"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$toggleShuffle",
    version: "2.0.0",
    description: "Toggles the shuffle mode for this queue, returns bool",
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
            name: "dynamic",
            description: "Whether to shuffle the queue dynamically",
            rest: false,
            type: forgescript_1.ArgType.Boolean,
            default: true
        },
    ],
    output: forgescript_1.ArgType.Boolean,
    execute(ctx, [guild, dynamic]) {
        return this.success(!!ctx.client.music.getQueue(guild)?.toggleShuffle(dynamic ?? undefined));
    },
});
//# sourceMappingURL=toggleShuffle.js.map