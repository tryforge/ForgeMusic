/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { defineProperties } from "@tryforge/forgescript"
import type { Track } from "discord-player"

export enum TrackProperty {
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

export const TrackProperties = defineProperties<typeof TrackProperty, Track>({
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
})