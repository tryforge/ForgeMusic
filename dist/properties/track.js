"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrackProperties = exports.TrackProperty = void 0;
const forgescript_1 = require("@tryforge/forgescript");
var TrackProperty;
(function (TrackProperty) {
    TrackProperty["id"] = "id";
    TrackProperty["url"] = "url";
    TrackProperty["title"] = "title";
    TrackProperty["cleanTitle"] = "cleanTitle";
    TrackProperty["description"] = "description";
    TrackProperty["authorName"] = "authorName";
    TrackProperty["thumbnailUrl"] = "thumbnailUrl";
    TrackProperty["duration"] = "duration";
    TrackProperty["durationFormatted"] = "durationFormatted";
    TrackProperty["views"] = "views";
    TrackProperty["requesterID"] = "requesterID";
    TrackProperty["queryType"] = "queryType";
    TrackProperty["source"] = "source";
    TrackProperty["live"] = "live";
    TrackProperty["seekable"] = "seekable";
    TrackProperty["hasMetadata"] = "hasMetadata";
    TrackProperty["hasResource"] = "hasResource";
    TrackProperty["hyperlink"] = "hyperlink";
})(TrackProperty || (exports.TrackProperty = TrackProperty = {}));
exports.TrackProperties = (0, forgescript_1.defineProperties)({
    id: (i) => i?.id,
    url: (i) => i?.url,
    title: (i) => i?.title,
    cleanTitle: (i) => i?.cleanTitle,
    description: (i) => i?.description,
    authorName: (i) => i?.author,
    thumbnailUrl: (i) => i?.thumbnail,
    duration: (i) => i?.durationMS ?? 0,
    durationFormatted: (i) => i?.duration,
    views: (i) => i?.views ?? 0,
    requesterID: (i) => i?.requestedBy?.id,
    queryType: (i) => i?.queryType,
    source: (i) => i?.source,
    live: (i) => i?.live ?? false,
    seekable: (i) => i?.seekable ?? false,
    hasMetadata: (i) => i?.hasMetadata ?? false,
    hasResource: (i) => i?.hasResource ?? false,
    hyperlink: (i) => i?.toHyperlink(),
});
//# sourceMappingURL=track.js.map