"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.MusicCommandManager = exports.HandlerName = void 0;
const forgescript_1 = require("@tryforge/forgescript");
/**
 * The handler name used to register the music events and commands.
 */
exports.HandlerName = "ForgeMusicEvents";
/**
 * The command manager used by this extension.
 */
class MusicCommandManager extends forgescript_1.BaseCommandManager {
    handlerName = exports.HandlerName;
}
exports.MusicCommandManager = MusicCommandManager;
//# sourceMappingURL=MusicCommandManager.js.map