"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const constants_1 = require("../utils/constants");
exports.default = new forgescript_1.NativeFunction({
    name: "$isFilterEnabled",
    version: "1.0.0",
    description: "Checks whether the provided filter is enabled",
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
            name: "filter",
            description: "The filter to check",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: constants_1.FFMPEGFilter,
        },
    ],
    output: forgescript_1.ArgType.Boolean,
    execute(ctx, [guild, filter]) {
        return this.success(!!ctx.client.music.getQueue(guild)?.filters.ffmpeg.isEnabled(filter));
    },
});
//# sourceMappingURL=isFilterEnabled.js.map