"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$trackProgressBar",
    version: "2.0.0",
    description: "Creates a progress bar for current track progress",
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
    output: forgescript_1.ArgType.String,
    execute(ctx, [guild]) {
        return this.success(ctx.client.music.getQueue(guild ?? ctx.guild)?.node.createProgressBar());
    },
});
//# sourceMappingURL=trackProgressBar.js.map