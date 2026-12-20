"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Context = void 0;
const forgescript_1 = require("@tryforge/forgescript");
const discord_player_1 = require("discord-player");
const contextNoop_1 = __importDefault(require("../functions/contextNoop"));
class Context extends forgescript_1.Context {
    runtime;
    #cache = {};
    constructor(runtime) {
        super(runtime);
        this.runtime = runtime;
    }
    get obj() {
        return this.runtime.obj;
    }
    get extendedStates() {
        return this.runtime.states;
    }
    get queue() {
        return (this.#cache.queue ??=
            "queue" in this.obj
                ? this.obj.queue
                : this.obj instanceof discord_player_1.GuildQueue
                    ? this.obj
                    : null);
    }
    get track() {
        return (this.#cache.track ??=
            "track" in this.obj
                ? this.obj.track
                : this.obj instanceof discord_player_1.Track
                    ? this.obj
                    : null);
    }
    get noop() {
        return contextNoop_1.default.bind(this);
    }
}
exports.Context = Context;
//# sourceMappingURL=Context.js.map