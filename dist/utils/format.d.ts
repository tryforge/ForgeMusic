import type { Track } from "discord-player";
export declare const PLACEHOLDER_PATTERN: RegExp;
export declare function formatTrack(template: string, track: Track, position: number): string;
/**
 * Formats a list of tracks using a template.
 * @param tracks The tracks to format.
 * @param template The text with `{position}` and `{track.*}` placeholders.
 * @param separator The separator for each result.
 * @param offset The index of the first track.
 */
export declare function formatTracks(tracks: Track[], template: string, separator: string, offset?: number): string;
export declare const DEFAULT_TEMPLATE = "{position}. {track.title} | {track.requestedBy}";
//# sourceMappingURL=format.d.ts.map