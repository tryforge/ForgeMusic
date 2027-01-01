/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, array, NativeFunction } from "@tryforge/forgescript"
import { EqualizerProperty } from "../../types"

export default new NativeFunction({
    name: "$oldEqualizer",
    version: "2.0.0",
    description: "Retrieves old data from an event whose context updated equalizer filters",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            required: true,
            rest: false,
            type: ArgType.Enum,
            enum: EqualizerProperty
        },
        {
            name: "separator",
            description: "The separator to use for each property",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: [
        ArgType.Json,
        array<ArgType.Number>()
    ],
    execute(ctx, [prop, sep]) {
        const equalizer = ctx.extendedStates?.equalizer?.old
        if (!equalizer) return this.success()

        if (!prop) return this.successJSON(equalizer)
        return this.success(equalizer.map((x) => x[prop]).join(sep ?? ", "))
    },
})