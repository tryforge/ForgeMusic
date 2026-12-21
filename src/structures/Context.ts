/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Context as BaseContext, IContextCache, IRunnable, IStates, Sendable } from "@tryforge/forgescript"
import { GuildQueue, Track, type BiquadFilters, type QueueFilters } from "discord-player"
import type {
    CommonResamplerFilterPreset,
    CompressorParameters,
    DSPFilter,
    EqualizerBand,
    ReverbParameters
} from "../types"
import contextNoop from "../functions/contextNoop"

export type ExtendedSendable = Sendable | GuildQueue | Track

export interface IExtendedStates extends IStates {
    filters:
    | BiquadFilters
    | CommonResamplerFilterPreset
    | ReverbParameters
    | CompressorParameters
    | EqualizerBand[]
    | DSPFilter[]
    | (keyof QueueFilters)[]
    volume: number
    rate: number
}

export type ExtendedStates = {
    [K in keyof IExtendedStates]?: {
        old?: IExtendedStates[K] | null
        new?: IExtendedStates[K] | null
    }
}

export interface IExtendedRunnable extends IRunnable {
    obj: ExtendedSendable
    states?: ExtendedStates
}

export interface IExtendedContextCache extends IContextCache {
    queue: GuildQueue | null
    track: Track | null
}

export class Context extends BaseContext {
    #cache: Partial<IExtendedContextCache> = {}

    public constructor(public readonly runtime: IExtendedRunnable) {
        super(runtime)
    }

    public override get obj() {
        return this.runtime.obj
    }

    public get extendedStates() {
        return this.runtime.states
    }

    public get queue() {
        return (this.#cache.queue ??=
            "queue" in this.obj
                ? (this.obj.queue as GuildQueue)
                : this.obj instanceof GuildQueue
                    ? this.obj
                    : null)
    }

    public get track() {
        return (this.#cache.track ??=
            "track" in this.obj
                ? (this.obj.track as Track)
                : this.obj instanceof Track
                    ? this.obj
                    : null)
    }

    public override get noop(): (...args: any[]) => void {
        return contextNoop.bind(this)
    }
}
