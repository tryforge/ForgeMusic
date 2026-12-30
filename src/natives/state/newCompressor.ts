/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { CompressorProperty } from "../../types"

export default new NativeFunction({
    name: "$newCompressor",
    version: "2.0.0",
    description: "Retrieves new data from an event whose context updated compressor filters",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            required: true,
            rest: false,
            type: ArgType.Enum,
            enum: CompressorProperty
        },
    ],
    output: [
        ArgType.Json,
        ArgType.Number
    ],
    execute(ctx, [prop]) {
        const compressor = ctx.extendedStates?.compressor?.new
        if (!compressor) return this.success()

        if (!prop) return this.successJSON(compressor)
        return this.success(compressor[prop])
    },
})