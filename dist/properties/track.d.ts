import type { Track } from "discord-player";
export declare enum TrackProperty {
    id = "id",
    url = "url",
    title = "title",
    cleanTitle = "cleanTitle",
    description = "description",
    authorName = "authorName",
    thumbnailUrl = "thumbnailUrl",
    duration = "duration",
    durationFormatted = "durationFormatted",
    views = "views",
    requesterID = "requesterID",
    queryType = "queryType",
    source = "source",
    live = "live",
    seekable = "seekable",
    hasMetadata = "hasMetadata",
    hasResource = "hasResource",
    hyperlink = "hyperlink"
}
export declare const TrackProperties: import("@tryforge/forgescript").Properties<typeof TrackProperty, Track<unknown>>;
//# sourceMappingURL=track.d.ts.map