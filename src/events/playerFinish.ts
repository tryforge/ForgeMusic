/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "playerFinish",
    version: "1.0.0",
    description: "Emitted when the audio player finishes streaming an audio track",
    async listener(queue, track) {
        const commands = this.music.commands.get("playerFinish")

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
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
