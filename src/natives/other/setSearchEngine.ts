/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { QueryType, type SearchQueryType } from "discord-player"

export default new NativeFunction({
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
            type: ArgType.String,
        },
        {
            name: "fallback",
            description: "The fallback search engine to use",
            rest: false,
            type: ArgType.Enum,
            enum: QueryType,
        },
    ],
    execute(ctx, [engine, fallbackEngine]) {
        ctx.searchOptions = {
            ...ctx.searchOptions,
            searchEngine: (engine || undefined) as SearchQueryType | `ext:${string}` | undefined,
            fallbackSearchEngine: fallbackEngine || undefined
        }
        return this.success()
    },
})
