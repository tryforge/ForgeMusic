"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const filters_1 = require("../utils/filters");
const constants_1 = require("../utils/constants");
exports.default = new forgescript_1.NativeFunction({
    name: "$disableFilters",
    version: "1.0.0",
    description: "Disables the provided FFMPEG filters",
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
            description: "The filters to disable",
            required: true,
            rest: true,
            type: forgescript_1.ArgType.Enum,
            enum: constants_1.FFMPEGFilter,
        },
    ],
    async execute(ctx, [guild, filters]) {
        const queue = ctx.client.music.getQueue(guild);
        if (queue)
            await (0, filters_1.applyFilters)(queue, filters, false);
        return this.success();
    },
});
//# sourceMappingURL=disableFilters.js.map