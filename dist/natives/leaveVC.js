"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$leaveVC",
    version: "1.0.0",
    description: "Destroys the current voice connection",
    aliases: ["$leaveVoiceChannel"],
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
        ctx.client.music.getQueue(guild ?? ctx.guild)?.connection?.destroy();
        return this.success();
    },
});
//# sourceMappingURL=leaveVC.js.map