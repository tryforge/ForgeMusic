/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$oldFilter",
    version: "2.0.0",
    description: "Retrieves old data from an event whose context updated filters",
    aliases: ["$oldFilters"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "separator",
            description: "The separator to use in case of array",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: ArgType.Unknown,
    execute(ctx, [sep]) {
        const filter = ctx.extendedStates?.filters?.old
        return this.success(Array.isArray(filter) ? filter.join(sep ?? ", ") : filter)
    },
})