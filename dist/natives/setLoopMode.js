"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const discord_player_1 = require("discord-player");
exports.default = new forgescript_1.NativeFunction({
    name: "$setLoopMode",
    version: "1.0.0",
    description: "Sets the loop mode of current queue",
    aliases: ["$setRepeatMode"],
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
            name: "mode",
            description: "The loop mode to set",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: discord_player_1.QueueRepeatMode,
        },
    ],
    execute(ctx, [guild, mode]) {
        ctx.client.music.getQueue(guild)?.setRepeatMode(mode);
        return this.success();
    },
});
//# sourceMappingURL=setLoopMode.js.map