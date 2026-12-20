"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const MusicEventHandler_1 = require("../handlers/MusicEventHandler");
const Context_1 = require("../structures/Context");
// Bulk
exports.default = new MusicEventHandler_1.MusicEventHandler({
    name: "audioTracksAdd",
    version: "1.0.0",
    description: "Emitted when multiple audio track are added to the queue",
    async listener(queue, tracks) {
        const commands = this.music.commands.get("audioTracksAdd");
        for (const command of commands) {
            const ctx = new Context_1.Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue,
                    tracks
                },
                client: this,
                command,
                data: command.compiled.code,
            });
            forgescript_1.Interpreter.run(ctx);
        }
    },
});
//# sourceMappingURL=audioTracksAdd.js.map