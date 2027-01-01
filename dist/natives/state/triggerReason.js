"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
    name: "$triggerReason",
    version: "2.0.0",
    description: "Retrieves data from an event whose context was a player trigger instance",
    unwrap: true,
    output: forgescript_1.ArgType.String,
    execute(ctx) {
        return this.success(ctx.extendedStates?.trigger);
    },
});
//# sourceMappingURL=triggerReason.js.map