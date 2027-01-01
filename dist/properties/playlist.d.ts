import type { Playlist } from "discord-player";
export declare enum PlaylistProperty {
    id = "id",
    url = "url",
    type = "type",
    title = "title",
    description = "description",
    authorName = "authorName",
    authorUrl = "authorUrl",
    thumbnailUrl = "thumbnailUrl",
    estimatedDuration = "estimatedDuration",
    durationFormatted = "durationFormatted",
    source = "source",
    trackIDs = "trackIDs"
}
export declare const PlaylistProperties: import("@tryforge/forgescript").Properties<typeof PlaylistProperty, Playlist>;
//# sourceMappingURL=playlist.d.ts.map