"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$resetEqualizer",
    version: "2.0.0",
    description: "Resets every equalizer band to its default gain, returns bool",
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
        const equalizer = ctx.client.music.getQueue(guild ?? ctx.guild)?.filters.equalizer;
        equalizer?.resetEQ();
        return this.success(!!equalizer);
    },
});
//# sourceMappingURL=resetEqualizer.js.map