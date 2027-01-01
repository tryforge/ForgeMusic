/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { MusicEventHandler } from "../handlers/MusicEventHandler"
import { Context } from "../structures/Context"

export default new MusicEventHandler({
    name: "audioTracksAdd",
    version: "1.0.0",
    description: "Emitted when multiple audio track are added to the queue",
    async listener(queue, tracks) {
        const commands = this.music.commands.get("audioTracksAdd")

        for (const command of commands) {
            const ctx = new Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue
                },
                client: this,
                command,
                states: { tracks },
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
