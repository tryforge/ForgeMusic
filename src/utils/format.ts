/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { Track } from "discord-player"

export const PLACEHOLDER_PATTERN = /\{([a-zA-Z_$][\w$]*(?:\.[\w$]+)*)\}/g

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"])

function readPath(source: unknown, path: string[]): unknown {
    let current: any = source

    for (const key of path) {
        if (current == null || FORBIDDEN_KEYS.has(key)) return undefined
        current = current[key]
    }

    return typeof current === "function" ? undefined : current
}

export function formatTrack(template: string, track: Track, position: number): string {
    return template.replace(PLACEHOLDER_PATTERN, (match, path: string) => {
        const [root, ...rest] = path.split(".")

        if (root === "position" && !rest.length) return String(position)
        if (root !== "track") return match

        const value = readPath(track, rest)
        return value == null ? "" : String(value)
    })
}

/**
 * Formats a list of tracks using a template.
 * @param tracks The tracks to format.
 * @param template The text with `{position}` and `{track.*}` placeholders.
 * @param separator The separator for each result.
 * @param offset The index of the first track.
 */
export function formatTracks(tracks: Track[], template: string, separator: string, offset = 0): string {
    return tracks.map((track, i) => formatTrack(template, track, offset + i + 1)).join(separator)
}

export const DEFAULT_TEMPLATE = "{position}. {track.title} | {track.requestedBy}"
