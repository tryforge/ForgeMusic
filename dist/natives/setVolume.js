"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$setVolume",
    version: "1.0.0",
    description: "Sets the volume of current queue, returns bool",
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
            name: "volume",
            description: "The volume to set",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
    ],
    output: forgescript_1.ArgType.Boolean,
    execute(ctx, [guild, volume]) {
        return this.success(!!ctx.client.music.getQueue(guild)?.node.setVolume(volume));
    },
});
//# sourceMappingURL=setVolume.js.map