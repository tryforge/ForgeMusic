"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const types_1 = require("../../types");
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
    output: (0, forgescript_1.array)(types_1.FFMPEGFilter),
    execute(ctx, [guild, sep]) {
        const filters = ctx.client.music.getQueue(guild ?? ctx)?.filters.ffmpeg.getFiltersDisabled();
        const keys = Object.entries(types_1.FFMPEGFilter);
        return this.success(filters?.map((x) => keys.find(([, value]) => value === x)?.[0]).join(sep ?? ", "));
    },
});
//# sourceMappingURL=getDisabledFilters.js.map