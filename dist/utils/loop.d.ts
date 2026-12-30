import type { Context, IExtendedCompiledFunctionField, Return } from "@tryforge/forgescript";
import type { Track } from "discord-player";
export declare const TRACK_VARIABLE = "track";
export declare const POSITION_VARIABLE = "position";
export interface ITrackLoopOptions {
    /**
     * The current context.
     */
    ctx: Context;
    /**
     * The tracks to loop over.
     */
    tracks: Track[];
    /**
     * The code executed for each track.
     */
    code?: IExtendedCompiledFunctionField;
    /**
     * The environment variable name that holds the track.
     */
    trackVar?: string | null;
    /**
     * The environment variable name that holds the position.
     */
    positionVar?: string | null;
    /**
     * The position of the first track, starting at `0`.
     */
    start?: number;
    /**
     * The function used to execute the code field.
     */
    run: (code: IExtendedCompiledFunctionField) => Promise<Return>;
}
export type TrackLoopResult = {
    values: string[];
    error?: undefined;
} | {
    error: Return;
    values?: undefined;
};
/**
 * Runs code for every track.
 * @param options The options used for looping.
 */
export declare function loopTracks(options: ITrackLoopOptions): Promise<TrackLoopResult>;
//# sourceMappingURL=loop.d.ts.map