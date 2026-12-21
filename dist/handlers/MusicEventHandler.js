"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.MusicEventHandler = void 0;
const forgescript_1 = require("@tryforge/forgescript");
/**
 * The event handler used by this extension.
 */
class MusicEventHandler extends forgescript_1.BaseEventHandler {
    register(client) {
        client.music.player.events.on(this.name, this.listener.bind(client));
    }
}
exports.MusicEventHandler = MusicEventHandler;
//# sourceMappingURL=MusicEventHandler.js.map