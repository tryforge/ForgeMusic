/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { AudioFilters, type GuildQueue } from "discord-player"
import type { FFMPEGFilter } from "./constants"

type FilterName = (typeof AudioFilters.names)[number]

export function resolveFilters(names: FFMPEGFilter[]): FilterName[] {
    const resolved = names
        .map((name) => AudioFilters.names.find((filter) => filter.toLowerCase() === name.toLowerCase()))
        .filter((filter): filter is FilterName => !!filter)

    return [...new Set(resolved)]
}

export async function applyFilters(queue: GuildQueue, names: FFMPEGFilter[], enable: boolean) {
    const ffmpeg = queue.filters.ffmpeg
    const targets = resolveFilters(names).filter((filter) => ffmpeg.isEnabled(filter) !== enable)

    if (targets.length) await ffmpeg.toggle(targets)
}
