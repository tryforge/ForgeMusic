/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { ReverbProperty } from "../../types"

export default new NativeFunction({
    name: "$newReverb",
    version: "2.0.0",
    description: "Retrieves new data from an event whose context updated reverb filters",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            required: true,
            rest: false,
            type: ArgType.Enum,
            enum: ReverbProperty
        },
    ],
    output: [
        ArgType.Json,
        ArgType.Number
    ],
    execute(ctx, [prop]) {
        const reverb = ctx.extendedStates?.reverb?.new
        if (!reverb) return this.success()

        if (!prop) return this.successJSON(reverb)
        return this.success(reverb[prop])
    },
})