"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const KEY = "__forgeMusicTrack";
exports.default = new forgescript_1.NativeFunction({
    name: "$trackInfo",
    version: "1.0.0",
    description: "Returns information about the current track",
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
            name: "properties",
            description: "The track properties to be accessed",
            required: true,
            rest: true,
            type: forgescript_1.ArgType.String,
        },
    ],
    output: forgescript_1.ArgType.String,
    execute(ctx, [guild, properties]) {
        const queue = ctx.client.music.getQueue(guild);
        if (!queue?.currentTrack)
            return this.success();
        ctx.setEnvironmentKey(KEY, queue.currentTrack);
        const value = ctx.getEnvironmentKey(KEY, ...properties);
        ctx.deleteEnvironmentKey(KEY);
        return this.success(value);
    },
});
//# sourceMappingURL=trackInfo.js.map