"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const types_1 = require("../../types");
exports.default = new forgescript_1.NativeFunction({
    name: "$oldCompressor",
    version: "2.0.0",
    description: "Retrieves old data from an event whose context updated compressor filters",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: types_1.CompressorProperty
        },
    ],
    output: [
        forgescript_1.ArgType.Json,
        forgescript_1.ArgType.Number
    ],
    execute(ctx, [prop]) {
        const compressor = ctx.extendedStates?.compressor?.old;
        if (!compressor)
            return this.success();
        if (!prop)
            return this.successJSON(compressor);
        return this.success(compressor[prop]);
    },
});
//# sourceMappingURL=oldCompressor.js.map