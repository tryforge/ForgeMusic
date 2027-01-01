"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.Context = void 0;
const forgescript_1 = require("@tryforge/forgescript");
const discord_player_1 = require("discord-player");
class Context extends forgescript_1.Context {
    runtime;
    #cache = {};
    searchOptions = {};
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
    clearSearchOptions() {
        this.searchOptions = {};
    }
}
exports.Context = Context;
//# sourceMappingURL=Context.js.map