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
    name: "error",
    version: "1.0.0",
    description: "Emitted when the queue encounters an error",
    async listener(queue, error) {
        const commands = this.music.commands.get("error");
        if (!commands.length)
            return forgescript_1.Logger.error("[ForgeMusic]", error);
        for (const command of commands) {
            const ctx = new Context_1.Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue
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
//# sourceMappingURL=error.js.map