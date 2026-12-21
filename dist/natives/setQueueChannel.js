"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$setQueueChannel",
    version: "2.0.0",
    description: "Sets the text channel for a queue",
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
            name: "channel ID",
            description: "The channel to set",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.TextChannel,
            check: (i) => !i.isDMBased()
        },
    ],
    execute(ctx, [guild, channel]) {
        ctx.client.music.getQueue(guild)?.setMetadata({ text: channel });
        return this.success();
    },
});
//# sourceMappingURL=setQueueChannel.js.map