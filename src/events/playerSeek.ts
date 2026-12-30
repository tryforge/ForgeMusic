/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "playerSeek",
    version: "2.0.0",
    description: "Emitted when the audio player seeks the current track",
    async listener(queue, seek) {
        const commands = this.music.commands.get("playerSeek")

        for (const command of commands) {
            const ctx = new Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue
                },
                client: this,
                command,
                states: { seek },
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
