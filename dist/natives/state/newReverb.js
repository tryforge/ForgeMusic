"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const types_1 = require("../../types");
exports.default = new forgescript_1.NativeFunction({
    name: "$newReverb",
    version: "2.0.0",
    description: "Retrieves new data from an event whose context updated reverb filters",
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
        const reverb = ctx.extendedStates?.reverb?.new;
        if (!reverb)
            return this.success();
        if (!prop)
            return this.successJSON(reverb);
        return this.success(reverb[prop]);
    },
});
//# sourceMappingURL=newReverb.js.map