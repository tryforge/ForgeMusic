"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$skipTo",
    version: "1.0.0",
    description: "Skips the current track to given position, returns bool",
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
            description: "The position of the track to play",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
    ],
    output: forgescript_1.ArgType.Boolean,
    execute(ctx, [guild, position]) {
        return this.success(!!ctx.client.music.getQueue(guild)?.node.skipTo(position));
    },
});
//# sourceMappingURL=skipTo.js.map