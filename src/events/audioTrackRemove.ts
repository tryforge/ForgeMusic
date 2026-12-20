/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "audioTrackRemove",
    version: "1.0.0",
    description: "Emitted when an audio track is removed from the queue",
    async listener(queue, track) {
        const commands = this.music.commands.get("audioTrackRemove")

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
