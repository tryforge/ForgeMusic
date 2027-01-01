/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { SkipProperties, SkipProperty } from "../../properties/skip"

export default new NativeFunction({
    name: "$skipInfo",
    version: "2.0.0",
    description: "Retrieves data from an event whose context was a player skip instance",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            rest: false,
            type: ArgType.Enum,
            enum: SkipProperty,
        },
    ],
    output: [
        ArgType.Json,
        ArgType.String
    ],
    execute(ctx, [prop]) {
        const skip = ctx.extendedStates?.skip
        if (!skip) return this.success()

        if (!prop) return this.successJSON(skip)
        return this.success(SkipProperties[prop](skip))
    },
})
