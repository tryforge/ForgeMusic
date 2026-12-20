"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const discord_player_1 = require("discord-player");
exports.default = new forgescript_1.NativeFunction({
    name: "$getAvailableProviders",
    version: "1.0.0",
    description: "Returns the available audio providers",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "separator",
            description: "The separator to use for each filter",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: ", ",
        },
    ],
    output: (0, forgescript_1.array)(),
    execute(ctx, [sep]) {
        const names = [...(0, discord_player_1.useMainPlayer)().extractors.store.values()].map((x) => x.constructor.name.replace("Extractor", "").replace(/[^a-zA-Z+]/g, ""));
        return this.success(names.join(sep ?? ", "));
    },
});
//# sourceMappingURL=getAvailableProviders.js.map