/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "playerResume",
    version: "1.0.0",
    description: "Emitted when an audio player is resumed",
    async listener(queue) {
        const commands = this.music.commands.get("playerResume")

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
