"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$trackProgressBar",
    version: "2.0.0",
    description: "Creates a progress bar for current track progress",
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
            name: "length",
            description: "The amount of segments of the bar, defaults to 15",
            rest: false,
            type: forgescript_1.ArgType.Number,
            default: 15
        },
        {
            name: "indicator",
            description: "The symbol marking the current position, defaults to 🔘",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: "🔘"
        },
        {
            name: "elapsed char",
            description: "The symbol for the elapsed part, defaults to ▬",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: "▬"
        },
        {
            name: "remaining char",
            description: "The symbol for the remaining part, defaults to ▬",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: "▬"
        },
        {
            name: "timecodes",
            description: "Whether to show the current and total time, defaults to true",
            rest: false,
            type: forgescript_1.ArgType.Boolean,
            default: true
        },
        {
            name: "separator",
            description: "The separator between the timecodes and the bar, defaults to ┃",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: "┃"
        },
    ],
    output: forgescript_1.ArgType.String,
    execute(ctx, [guild, length, indicator, leftChar, rightChar, timecodes, separator]) {
        return this.success(ctx.client.music.getQueue(guild ?? ctx)?.node.createProgressBar({
            length: length ? Math.max(Math.floor(length), 1) : undefined,
            indicator: indicator || undefined,
            leftChar: leftChar || undefined,
            rightChar: rightChar || undefined,
            timecodes: typeof timecodes === "boolean" ? timecodes : undefined,
            separator: separator || undefined,
        }));
    },
});
//# sourceMappingURL=trackProgressBar.js.map