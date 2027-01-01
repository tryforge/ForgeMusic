/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import type { Context, IExtendedCompiledFunctionField, Return } from "@tryforge/forgescript"
import type { Track } from "discord-player"

export const TRACK_VARIABLE = "track"
export const POSITION_VARIABLE = "position"

export interface ITrackLoopOptions {
    /**
     * The current context.
     */
    ctx: Context
    /**
     * The tracks to loop over.
     */
    tracks: Track[]
    /**
     * The code executed for each track.
     */
    code?: IExtendedCompiledFunctionField
    /**
     * The environment variable name that holds the track.
     */
    trackVar?: string | null
    /**
     * The environment variable name that holds the position.
     */
    positionVar?: string | null
    /**
     * The position of the first track, starting at `0`.
     */
    start?: number
    /**
     * The function used to execute the code field.
     */
    run: (code: IExtendedCompiledFunctionField) => Promise<Return>
}

export type TrackLoopResult = {
    values: string[]
    error?: undefined
} | {
    error: Return
    values?: undefined
}

/**
 * Runs code for every track.
 * @param options The options used for looping.
 */
export async function loopTracks(options: ITrackLoopOptions): Promise<TrackLoopResult> {
    const { ctx, tracks, code, run, start = 0 } = options
    const trackKey = options.trackVar || TRACK_VARIABLE
    const positionKey = options.positionVar || POSITION_VARIABLE
    const values = new Array<string>()

    try {
        for (let i = 0; i < tracks.length; i++) {
            const track = tracks[i]
            const position = start + i + 1

            if (!code) {
                values.push(
                    `${position}. ${track.toString()}${track.requestedBy ? ` | ${track.requestedBy.toString()}` : ""}`
                )
                continue
            }

            ctx.setEnvironmentKey(trackKey, track)
            ctx.setEnvironmentKey(positionKey, position)

            const result = await run(code)
            if (!result.success && !result.return) return { error: result }
            if (result.value) values.push(String(result.value))
        }
    } finally {
        ctx.deleteEnvironmentKey(trackKey)
        ctx.deleteEnvironmentKey(positionKey)
    }

    return { values }
}
