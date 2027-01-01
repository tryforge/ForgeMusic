/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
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
            type: ArgType.Guild,
        },
        {
            name: "length",
            description: "The amount of segments of the bar, defaults to 15",
            rest: false,
            type: ArgType.Number,
            default: 15
        },
        {
            name: "indicator",
            description: "The symbol marking the current position, defaults to 🔘",
            rest: false,
            type: ArgType.String,
            default: "🔘"
        },
        {
            name: "elapsed char",
            description: "The symbol for the elapsed part, defaults to ▬",
            rest: false,
            type: ArgType.String,
            default: "▬"
        },
        {
            name: "remaining char",
            description: "The symbol for the remaining part, defaults to ▬",
            rest: false,
            type: ArgType.String,
            default: "▬"
        },
        {
            name: "timecodes",
            description: "Whether to show the current and total time, defaults to true",
            rest: false,
            type: ArgType.Boolean,
            default: true
        },
        {
            name: "separator",
            description: "The separator between the timecodes and the bar, defaults to ┃",
            rest: false,
            type: ArgType.String,
            default: "┃"
        },
    ],
    output: ArgType.String,
    execute(ctx, [guild, length, indicator, leftChar, rightChar, timecodes, separator]) {
        return this.success(
            ctx.client.music.getQueue(guild ?? ctx)?.node.createProgressBar({
                length: length ? Math.max(Math.floor(length), 1) : undefined,
                indicator: indicator || undefined,
                leftChar: leftChar || undefined,
                rightChar: rightChar || undefined,
                timecodes: typeof timecodes === "boolean" ? timecodes : undefined,
                separator: separator || undefined,
            })
        )
    },
})