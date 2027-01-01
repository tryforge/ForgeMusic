"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const MusicEventHandler_1 = require("../handlers/MusicEventHandler");
const Context_1 = require("../structures/Context");
exports.default = new MusicEventHandler_1.MusicEventHandler({
    name: "compressorUpdate",
    version: "2.0.0",
    description: "Emitted when a compressor filter is updated",
    async listener(queue, oldFilters, newFilters) {
        const commands = this.music.commands.get("compressorUpdate");
        for (const command of commands) {
            const ctx = new Context_1.Context({
                obj: {
                    channel: queue.metadata.text,
                    guild: queue.guild,
                    queue
                },
                client: this,
                command,
                states: {
                    compressor: {
                        new: newFilters,
                        old: oldFilters
                    }
                },
                data: command.compiled.code,
            });
            forgescript_1.Interpreter.run(ctx);
        }
    },
});
//# sourceMappingURL=compressorUpdate.js.map