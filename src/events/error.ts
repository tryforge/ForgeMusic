/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter, Logger } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "error",
    version: "1.0.0",
    description: "Emitted when the queue encounters an error",
    async listener(queue, error) {
        const commands = this.music.commands.get("error")
        if (!commands.length) return Logger.error("[ForgeMusic]", error)

        for (const command of commands) {
            const ctx = new Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue
                },
                client: this,
                command,
                extras: error.message,
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
