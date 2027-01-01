/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, array, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$getExtractors",
    version: "1.0.0",
    description: "Returns the available audio providers",
    aliases: ["$getAvailableProviders"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "separator",
            description: "The separator to use for each filter",
            rest: false,
            type: ArgType.String,
            default: ", ",
        },
    ],
    output: array<ArgType.String>(),
    execute(ctx, [sep]) {
        const names = [...ctx.client.music.player.extractors.store.values()].map(
            (x) => x.constructor.name.replace("Extractor", "").replace(/[^a-zA-Z+]/g, "")
        )

        return this.success(names.join(sep ?? ", "))
    },
})
