"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const skip_1 = require("../../properties/skip");
exports.default = new forgescript_1.NativeFunction({
    name: "$skipInfo",
    version: "2.0.0",
    description: "Retrieves data from an event whose context was a player skip instance",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: skip_1.SkipProperty,
        },
    ],
    output: [
        forgescript_1.ArgType.Json,
        forgescript_1.ArgType.String
    ],
    execute(ctx, [prop]) {
        const skip = ctx.extendedStates?.skip;
        if (!skip)
            return this.success();
        if (!prop)
            return this.successJSON(skip);
        return this.success(skip_1.SkipProperties[prop](skip));
    },
});
//# sourceMappingURL=skipInfo.js.map