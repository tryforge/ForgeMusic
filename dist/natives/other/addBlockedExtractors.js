"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$addBlockedExtractors",
    version: "2.0.0",
    description: "Adds blocked extractors to current track search",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "names",
            description: "The names of the extractors to block",
            required: true,
            rest: true,
            type: forgescript_1.ArgType.String,
        },
    ],
    execute(ctx, [names]) {
        ctx.searchOptions = {
            ...ctx.searchOptions,
            blockExtractors: [...(ctx.searchOptions.blockExtractors ?? []), ...names]
        };
        return this.success();
    },
});
//# sourceMappingURL=addBlockedExtractors.js.map