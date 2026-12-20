"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const constants_1 = require("../utils/constants");
exports.default = new forgescript_1.NativeFunction({
    name: "$getDisabledFilters",
    version: "1.0.0",
    description: "Returns all disabled FFMPEG filters",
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
        {
            name: "separator",
            description: "The separator to use for each filter",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: ", ",
        },
    ],
    output: (0, forgescript_1.array)(constants_1.FFMPEGFilter),
    execute(ctx, [guild, sep]) {
        return this.success(ctx.client.music.getQueue(guild ?? ctx.guild)?.filters.ffmpeg.getFiltersDisabled().join(sep ?? ", "));
    },
});
//# sourceMappingURL=getDisabledFilters.js.map