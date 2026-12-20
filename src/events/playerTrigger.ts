/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "playerTrigger",
    version: "1.0.0",
    description: "Emitted when the audio player is triggered",
    async listener(queue, track, reason) {
        const commands = this.music.commands.get("playerTrigger")

        for (const command of commands) {
            const ctx = new Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue,
                    track
                },
                client: this,
                command,
                environment: { reason },
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
