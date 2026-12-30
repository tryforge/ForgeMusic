/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$eventTracksCount",
    version: "2.0.0",
    description: "Returns the amount of tracks in a bulk add or remove event",
    unwrap: true,
    output: ArgType.Number,
    execute(ctx) {
        return this.success(ctx.extendedStates?.tracks?.length ?? 0)
    },
})
