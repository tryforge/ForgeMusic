/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import type { BaseChannel, GuildTextBasedChannel, VoiceBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$playTrack",
    version: "1.0.0",
    description: "Plays a track by query, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The voice channel to play the track on",
            required: true,
            rest: false,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isVoiceBased(),
        },
        {
            name: "query",
            description: "The track name or URL to be searched",
            required: true,
            rest: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [voice, query]) {
        const music = ctx.client.music
        await music.ready

        const options = ctx.searchOptions
        ctx.clearSearchOptions()

        try {
            await music.player.play(voice as VoiceBasedChannel, query, {
                ...options,
                nodeOptions: music.createQueueOptions(ctx.channel as GuildTextBasedChannel),
                requestedBy: ctx.user ?? undefined
            })
            return this.success(true)
        } catch (error) {
            ctx.noop(error)
            return this.success(false)
        }
    },
})
