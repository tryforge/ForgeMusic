/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { Context as BaseContext, IContextCache, IRunnable, IStates, Sendable } from "@tryforge/forgescript"
import {
    GuildQueue,
    Track,
    type BiquadFilters,
    type GuildQueueEvents,
    type PCMFilters,
    type PlayerTriggeredReason,
    type QueueFilters,
    type SearchOptions,
    type TrackSkipReason
} from "discord-player"
import type { QueueMetadata } from "../handlers"

export type ExtendedSendable = Sendable | GuildQueue | Track

export interface IExtendedStates extends IStates {
    filters:
    | BiquadFilters
    | Parameters<GuildQueueEvents["sampleRateFilterUpdate"]>[1]
    | PCMFilters[]
    | (keyof QueueFilters)[]
    reverb: Parameters<GuildQueueEvents["reverbUpdate"]>[1]
    compressor: Parameters<GuildQueueEvents["compressorUpdate"]>[1]
    equalizer: Parameters<GuildQueueEvents["equalizerUpdate"]>[1]
    volume: number
    sampleRate: number
}

export interface IEventData {
    seek?: Parameters<GuildQueueEvents["playerSeek"]>[1]
    skip?: { reason: TrackSkipReason, description: string }
    trigger?: PlayerTriggeredReason
    tracks?: Track[]
}

export type ExtendedStates = IEventData & {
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
    queue: GuildQueue<QueueMetadata> | null
    track: Track | null
}

export class Context extends BaseContext {
    #cache: Partial<IExtendedContextCache> = {}

    searchOptions: SearchOptions = {}

    public constructor(public readonly runtime: IExtendedRunnable) {
        super(runtime)
    }

    public override get obj() {
        return this.runtime.obj
    }

    public get extendedStates() {
        return this.runtime.states
    }

    public get queue(): GuildQueue<QueueMetadata> | null {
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

    public clearSearchOptions() {
        this.searchOptions = {}
    }
}
