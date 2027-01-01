import { Context as BaseContext, IContextCache, IRunnable, IStates, Sendable } from "@tryforge/forgescript";
import { GuildQueue, Track, type BiquadFilters, type GuildQueueEvents, type PCMFilters, type PlayerTriggeredReason, type QueueFilters, type SearchOptions, type TrackSkipReason } from "discord-player";
import type { QueueMetadata } from "../handlers";
export type ExtendedSendable = Sendable | GuildQueue | Track;
export interface IExtendedStates extends IStates {
    filters: BiquadFilters | Parameters<GuildQueueEvents["sampleRateFilterUpdate"]>[1] | PCMFilters[] | (keyof QueueFilters)[];
    reverb: Parameters<GuildQueueEvents["reverbUpdate"]>[1];
    compressor: Parameters<GuildQueueEvents["compressorUpdate"]>[1];
    equalizer: Parameters<GuildQueueEvents["equalizerUpdate"]>[1];
    volume: number;
    sampleRate: number;
}
export interface IEventData {
    seek?: Parameters<GuildQueueEvents["playerSeek"]>[1];
    skip?: {
        reason: TrackSkipReason;
        description: string;
    };
    trigger?: PlayerTriggeredReason;
    tracks?: Track[];
}
export type ExtendedStates = IEventData & {
    [K in keyof IExtendedStates]?: {
        old?: IExtendedStates[K] | null;
        new?: IExtendedStates[K] | null;
    };
};
export interface IExtendedRunnable extends IRunnable {
    obj: ExtendedSendable;
    states?: ExtendedStates;
}
export interface IExtendedContextCache extends IContextCache {
    queue: GuildQueue<QueueMetadata> | null;
    track: Track | null;
}
export declare class Context extends BaseContext {
    #private;
    readonly runtime: IExtendedRunnable;
    searchOptions: SearchOptions;
    constructor(runtime: IExtendedRunnable);
    get obj(): ExtendedSendable;
    get extendedStates(): ExtendedStates | undefined;
    get queue(): GuildQueue<QueueMetadata> | null;
    get track(): Track<any> | null;
    clearSearchOptions(): void;
}
//# sourceMappingURL=Context.d.ts.map