/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { defineProperties } from "@tryforge/forgescript"
import type { Playlist } from "discord-player"

export enum PlaylistProperty {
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

export const PlaylistProperties = defineProperties<typeof PlaylistProperty, Playlist>({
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
})