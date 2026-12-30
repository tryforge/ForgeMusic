"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const types_1 = require("../../types");
exports.default = new forgescript_1.NativeFunction({
    name: "$seekInfo",
    version: "2.0.0",
    description: "Retrieves data from an event whose context was a player seek instance",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: types_1.SeekProperty,
        },
    ],
    output: [
        forgescript_1.ArgType.Json,
        forgescript_1.ArgType.Number
    ],
    execute(ctx, [prop]) {
        const seek = ctx.extendedStates?.seek;
        if (!seek)
            return this.success();
        if (!prop)
            return this.successJSON(seek);
        return this.success(seek[prop]);
    },
});
//# sourceMappingURL=seekInfo.js.map