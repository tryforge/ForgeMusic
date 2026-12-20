/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, array, NativeFunction } from "@tryforge/forgescript"
import { useMainPlayer } from "discord-player"

export default new NativeFunction({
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
            type: ArgType.String,
            default: ", ",
        },
    ],
    output: array<ArgType.String>(),
    execute(ctx, [sep]) {
        const names = [...useMainPlayer().extractors.store.values()].map((x) =>
            x.constructor.name.replace("Extractor", "").replace(/[^a-zA-Z+]/g, "")
        )

        return this.success(names.join(sep ?? ", "))
    },
})
