import { Context as BaseContext, IContextCache, IRunnable, IStates, Sendable } from "@tryforge/forgescript";
import { GuildQueue, Track, type BiquadFilters, type QueueFilters } from "discord-player";
import type { CommonResamplerFilterPreset, CompressorParameters, DSPFilter, EqualizerBand, ReverbParameters } from "../types";
export type ExtendedSendable = Sendable | GuildQueue | Track;
export interface IExtendedStates extends IStates {
    filters: BiquadFilters | CommonResamplerFilterPreset | ReverbParameters | CompressorParameters | EqualizerBand[] | DSPFilter[] | (keyof QueueFilters)[];
    volume: number;
    rate: number;
}
export type ExtendedStates = {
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
    queue: GuildQueue | null;
    track: Track | null;
}
export declare class Context extends BaseContext {
    #private;
    readonly runtime: IExtendedRunnable;
    constructor(runtime: IExtendedRunnable);
    get obj(): ExtendedSendable;
    get extendedStates(): ExtendedStates | undefined;
    get queue(): GuildQueue<any> | null;
    get track(): Track<any> | null;
    get noop(): (...args: any[]) => void;
}
//# sourceMappingURL=Context.d.ts.map