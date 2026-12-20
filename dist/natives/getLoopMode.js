"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const discord_player_1 = require("discord-player");
exports.default = new forgescript_1.NativeFunction({
    name: "$getLoopMode",
    version: "1.0.0",
    description: "Returns the current loop mode",
    aliases: ["$getRepeatMode"],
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
    output: discord_player_1.QueueRepeatMode,
    execute(ctx, [guild]) {
        const queue = ctx.client.music.getQueue(guild ?? ctx.guild);
        if (!queue)
            return this.success();
        const [mode] = Object.entries(discord_player_1.QueueRepeatMode).find(([, value]) => value === queue.repeatMode) ?? [];
        return this.success(mode);
    },
});
//# sourceMappingURL=getLoopMode.js.map