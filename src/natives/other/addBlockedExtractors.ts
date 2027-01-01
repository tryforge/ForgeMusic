/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$addBlockedExtractors",
    version: "2.0.0",
    description: "Adds blocked extractors to current track search",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "names",
            description: "The names of the extractors to block",
            required: true,
            rest: true,
            type: ArgType.String,
        },
    ],
    execute(ctx, [names]) {
        ctx.searchOptions = {
            ...ctx.searchOptions,
            blockExtractors: [...(ctx.searchOptions.blockExtractors ?? []), ...names]
        }
        return this.success()
    },
})
