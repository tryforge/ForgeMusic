/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "sampleRateFilterUpdate",
    version: "2.0.0",
    description: "Emitted when a named sample rate filter is updated",
    async listener(queue, oldFilter, newFilter) {
        const commands = this.music.commands.get("sampleRateFilterUpdate")

        for (const command of commands) {
            const ctx = new Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue
                },
                client: this,
                command,
                states: {
                    filters: {
                        new: newFilter,
                        old: oldFilter
                    }
                },
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
