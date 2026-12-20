/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$findExtractor",
    version: "1.0.0",
    description: "Finds an extractor by name and returns its identifier",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the extractor to find",
            required: true,
            rest: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.String,
    execute(ctx, [name]) {
        const needle = name.toLowerCase()
        const extractor = [...ctx.client.music.player.extractors.store.values()].find(
            (ex) => ex.identifier.toLowerCase().includes(needle) || ex.constructor.name.toLowerCase().includes(needle)
        )

        return this.success(extractor?.identifier)
    },
})
