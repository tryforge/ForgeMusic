"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$clearQueueHistory",
    version: "1.0.0",
    description: "Clears the queue history of a guild",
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
    execute(ctx, [guild]) {
        ctx.client.music.getQueue(guild ?? ctx.guild)?.history.clear();
        return this.success();
    },
});
//# sourceMappingURL=clearQueueHistory.js.map