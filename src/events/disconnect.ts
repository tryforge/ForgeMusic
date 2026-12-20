/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "disconnect",
    version: "1.0.0",
    description: "Emitted when the bot is disconnected from a voice channel",
    async listener(queue) {
        const commands = this.music.commands.get("disconnect")

        for (const command of commands) {
            const ctx = new Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue
                },
                client: this,
                command,
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
