"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$oldSampleRate",
    version: "2.0.0",
    description: "Retrieves old data from an event whose context updated the sample rate",
    unwrap: true,
    output: forgescript_1.ArgType.Number,
    execute(ctx) {
        return this.success(ctx.extendedStates?.sampleRate?.old);
    },
});
//# sourceMappingURL=oldSampleRate.js.map