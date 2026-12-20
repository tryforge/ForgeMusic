"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const constants_1 = require("../utils/constants");
exports.default = new forgescript_1.NativeFunction({
    name: "$toggleFilters",
    version: "1.0.0",
    description: "Toggles the provided FFMPEG filters, returns bool",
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
            name: "filters",
            description: "The filters to toggle",
            required: true,
            rest: true,
            type: forgescript_1.ArgType.Enum,
            enum: constants_1.FFMPEGFilter,
        },
    ],
    output: forgescript_1.ArgType.Boolean,
    async execute(ctx, [guild, filters]) {
        return this.success(!!(await ctx.client.music.getQueue(guild)?.filters.ffmpeg.toggle(filters).catch(ctx.noop)));
    },
});
//# sourceMappingURL=toggleFilters.js.map