/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { SeekProperty } from "../../types"

export default new NativeFunction({
    name: "$seekInfo",
    version: "2.0.0",
    description: "Retrieves data from an event whose context was a player seek instance",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            rest: false,
            type: ArgType.Enum,
            enum: SeekProperty,
        },
    ],
    output: [
        ArgType.Json,
        ArgType.Number
    ],
    execute(ctx, [prop]) {
        const seek = ctx.extendedStates?.seek
        if (!seek) return this.success()

        if (!prop) return this.successJSON(seek)
        return this.success(seek[prop])
    },
})
