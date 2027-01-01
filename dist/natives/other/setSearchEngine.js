"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const discord_player_1 = require("discord-player");
exports.default = new forgescript_1.NativeFunction({
    name: "$setSearchEngine",
    version: "2.0.0",
    description: "Sets the search engine for current track search",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "engine",
            description: "The search engine. Can be an extractor identifier (e.g. ext:name)",
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "fallback",
            description: "The fallback search engine to use",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: discord_player_1.QueryType,
        },
    ],
    execute(ctx, [engine, fallbackEngine]) {
        ctx.searchOptions = {
            ...ctx.searchOptions,
            searchEngine: (engine || undefined),
            fallbackSearchEngine: fallbackEngine || undefined
        };
        return this.success();
    },
});
//# sourceMappingURL=setSearchEngine.js.map