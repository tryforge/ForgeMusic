/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "debug",
    version: "1.0.0",
    description: "Emitted when the queue sends debug info",
    async listener(queue, message) {
        const commands = this.music.commands.get("debug")

        for (const command of commands) {
            const ctx = new Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue
                },
                client: this,
                command,
                extras: message,
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
