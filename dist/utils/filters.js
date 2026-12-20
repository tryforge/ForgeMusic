"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveFilters = resolveFilters;
exports.applyFilters = applyFilters;
const discord_player_1 = require("discord-player");
function resolveFilters(names) {
    const resolved = names
        .map((name) => discord_player_1.AudioFilters.names.find((filter) => filter.toLowerCase() === name.toLowerCase()))
        .filter((filter) => !!filter);
    return [...new Set(resolved)];
}
async function applyFilters(queue, names, enable) {
    const ffmpeg = queue.filters.ffmpeg;
    const targets = resolveFilters(names).filter((filter) => ffmpeg.isEnabled(filter) !== enable);
    if (targets.length)
        await ffmpeg.toggle(targets);
}
//# sourceMappingURL=filters.js.map