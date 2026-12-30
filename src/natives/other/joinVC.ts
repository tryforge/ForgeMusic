/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, GuildTextBasedChannel, VoiceBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "@tryforge/forgescript"

export default new NativeFunction({
    name: "$joinVC",
    version: "2.0.0",
    description: "Joins a voice channel and creates a queue, returns bool",
    aliases: ["$joinVoiceChannel"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The voice channel to join",
            required: true,
            rest: false,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isVoiceBased(),
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel]) {
        const music = ctx.client.music
        const voice = channel as VoiceBasedChannel

        try {
            const queue = music.getQueue(voice.guild) ?? music.player.nodes.create(
                voice.guild.id,
                music.createQueueOptions(ctx.channel as GuildTextBasedChannel)
            )
            await queue.connect(voice)
            return this.success(true)
        } catch (error) {
            ctx.noop(error)
            return this.success(false)
        }
    },
})
