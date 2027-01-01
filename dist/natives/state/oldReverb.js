"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const types_1 = require("../../types");
exports.default = new forgescript_1.NativeFunction({
    name: "$oldReverb",
    version: "2.0.0",
    description: "Retrieves old data from an event whose context updated reverb filters",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: types_1.ReverbProperty
        },
    ],
    output: [
        forgescript_1.ArgType.Json,
        forgescript_1.ArgType.Number
    ],
    execute(ctx, [prop]) {
        const reverb = ctx.extendedStates?.reverb?.old;
        if (!prop)
            return this.successJSON(reverb);
        return this.success(reverb?.[prop]);
    },
});
//# sourceMappingURL=oldReverb.js.map