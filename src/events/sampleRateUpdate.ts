/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "sampleRateUpdate",
    version: "2.0.0",
    description: "Emitted when a sample rate is updated",
    async listener(queue, oldRate, newRate) {
        const commands = this.music.commands.get("sampleRateUpdate")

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
                    sampleRate: {
                        new: newRate,
                        old: oldRate
                    }
                },
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
