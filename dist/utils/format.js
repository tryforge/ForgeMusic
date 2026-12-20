"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_TEMPLATE = exports.PLACEHOLDER_PATTERN = void 0;
exports.formatTrack = formatTrack;
exports.formatTracks = formatTracks;
exports.PLACEHOLDER_PATTERN = /\{([a-zA-Z_$][\w$]*(?:\.[\w$]+)*)\}/g;
const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);
function readPath(source, path) {
    let current = source;
    for (const key of path) {
        if (current == null || FORBIDDEN_KEYS.has(key))
            return undefined;
        current = current[key];
    }
    return typeof current === "function" ? undefined : current;
}
function formatTrack(template, track, position) {
    return template.replace(exports.PLACEHOLDER_PATTERN, (match, path) => {
        const [root, ...rest] = path.split(".");
        if (root === "position" && !rest.length)
            return String(position);
        if (root !== "track")
            return match;
        const value = readPath(track, rest);
        return value == null ? "" : String(value);
    });
}
/**
 * Formats a list of tracks using a template.
 * @param tracks The tracks to format.
 * @param template The text with `{position}` and `{track.*}` placeholders.
 * @param separator The separator for each result.
 * @param offset The index of the first track.
 */
function formatTracks(tracks, template, separator, offset = 0) {
    return tracks.map((track, i) => formatTrack(template, track, offset + i + 1)).join(separator);
}
exports.DEFAULT_TEMPLATE = "{position}. {track.title} | {track.requestedBy}";
//# sourceMappingURL=format.js.map