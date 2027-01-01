"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaylistProperties = exports.PlaylistProperty = void 0;
const forgescript_1 = require("@tryforge/forgescript");
var PlaylistProperty;
(function (PlaylistProperty) {
    PlaylistProperty["id"] = "id";
    PlaylistProperty["url"] = "url";
    PlaylistProperty["type"] = "type";
    PlaylistProperty["title"] = "title";
    PlaylistProperty["description"] = "description";
    PlaylistProperty["authorName"] = "authorName";
    PlaylistProperty["authorUrl"] = "authorUrl";
    PlaylistProperty["thumbnailUrl"] = "thumbnailUrl";
    PlaylistProperty["estimatedDuration"] = "estimatedDuration";
    PlaylistProperty["durationFormatted"] = "durationFormatted";
    PlaylistProperty["source"] = "source";
    PlaylistProperty["trackIDs"] = "trackIDs";
})(PlaylistProperty || (exports.PlaylistProperty = PlaylistProperty = {}));
exports.PlaylistProperties = (0, forgescript_1.defineProperties)({
    id: (i) => i?.id,
    url: (i) => i?.url,
    type: (i) => i?.type,
    title: (i) => i?.title,
    description: (i) => i?.description,
    authorName: (i) => i?.author.name,
    authorUrl: (i) => i?.author.url,
    thumbnailUrl: (i) => i?.thumbnail,
    estimatedDuration: (i) => i?.estimatedDuration ?? 0,
    durationFormatted: (i) => i?.durationFormatted,
    source: (i) => i?.source,
    trackIDs: (i, sep) => i?.tracks.map((x) => x.id).join(sep ?? ", "),
});
//# sourceMappingURL=playlist.js.map