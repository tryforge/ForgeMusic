"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$newFilter",
    version: "2.0.0",
    description: "Retrieves new data from an event whose context updated filters",
    aliases: ["$newFilters"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "separator",
            description: "The separator to use in case of array",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: ", "
        },
    ],
    output: forgescript_1.ArgType.Unknown,
    execute(ctx, [sep]) {
        const filter = ctx.extendedStates?.filters?.new;
        return this.success(Array.isArray(filter) ? filter.join(sep ?? ", ") : filter);
    },
});
//# sourceMappingURL=newFilter.js.map