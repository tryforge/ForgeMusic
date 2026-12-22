"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const MusicEventHandler_1 = require("../handlers/MusicEventHandler");
const Context_1 = require("../structures/Context");
exports.default = new MusicEventHandler_1.MusicEventHandler({
    name: "playerError",
    version: "1.0.0",
    description: "Emitted when the audio player errors while streaming an audio track",
    async listener(queue, error, track) {
        const commands = this.music.commands.get("playerError");
        if (!commands.length)
            return forgescript_1.Logger.error("[ForgeMusic]", `Failed to play "${track.title}":`, error);
        for (const command of commands) {
            const ctx = new Context_1.Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue,
                    track
                },
                client: this,
                command,
                extras: error.message,
                data: command.compiled.code,
            });
            forgescript_1.Interpreter.run(ctx);
        }
    },
});
//# sourceMappingURL=playerError.js.map