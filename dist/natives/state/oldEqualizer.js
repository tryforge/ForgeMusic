"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const types_1 = require("../../types");
exports.default = new forgescript_1.NativeFunction({
    name: "$oldEqualizer",
    version: "2.0.0",
    description: "Retrieves old data from an event whose context updated equalizer filters",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: types_1.EqualizerProperty
        },
        {
            name: "separator",
            description: "The separator to use for each property",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: ", "
        },
    ],
    output: [
        forgescript_1.ArgType.Json,
        (0, forgescript_1.array)()
    ],
    execute(ctx, [prop, sep]) {
        const equalizer = ctx.extendedStates?.equalizer?.old;
        if (!equalizer)
            return this.success();
        if (!prop)
            return this.successJSON(equalizer);
        return this.success(equalizer.map((x) => x[prop]).join(sep ?? ", "));
    },
});
//# sourceMappingURL=oldEqualizer.js.map