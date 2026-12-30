/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$oldSampleRate",
    version: "2.0.0",
    description: "Retrieves old data from an event whose context updated the sample rate",
    unwrap: true,
    output: ArgType.Number,
    execute(ctx) {
        return this.success(ctx.extendedStates?.sampleRate?.old)
    },
})
