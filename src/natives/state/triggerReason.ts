/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$triggerReason",
    version: "2.0.0",
    description: "Retrieves data from an event whose context was a player trigger instance",
    unwrap: true,
    output: ArgType.String,
    execute(ctx) {
        return this.success(ctx.extendedStates?.trigger)
    },
})
