"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.POSITION_VARIABLE = exports.TRACK_VARIABLE = void 0;
exports.loopTracks = loopTracks;
exports.TRACK_VARIABLE = "track";
exports.POSITION_VARIABLE = "position";
/**
 * Runs code for every track.
 * @param options The options used for looping.
 */
async function loopTracks(options) {
    const { ctx, tracks, code, run, start = 0 } = options;
    const trackKey = options.trackVar || exports.TRACK_VARIABLE;
    const positionKey = options.positionVar || exports.POSITION_VARIABLE;
    const values = new Array();
    try {
        for (let i = 0; i < tracks.length; i++) {
            const track = tracks[i];
            const position = start + i + 1;
            if (!code) {
                values.push(`${position}. ${track.toString()}${track.requestedBy ? ` | ${track.requestedBy.toString()}` : ""}`);
                continue;
            }
            ctx.setEnvironmentKey(trackKey, track);
            ctx.setEnvironmentKey(positionKey, position);
            const result = await run(code);
            if (!result.success && !result.return)
                return { error: result };
            if (result.value)
                values.push(String(result.value));
        }
    }
    finally {
        ctx.deleteEnvironmentKey(trackKey);
        ctx.deleteEnvironmentKey(positionKey);
    }
    return { values };
}
//# sourceMappingURL=loop.js.map