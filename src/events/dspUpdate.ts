/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "dspUpdate",
    version: "1.0.0",
    description: "Emitted when DSP filters are updated",
    async listener(queue, oldFilters, newFilters) {
        const commands = this.music.commands.get("dspUpdate")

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
                        new: newFilters,
                        old: oldFilters
                    },
                },
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
