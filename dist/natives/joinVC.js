"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.Channel,
            check: (i) => i.isVoiceBased(),
        },
    ],
    output: forgescript_1.ArgType.Boolean,
    async execute(ctx, [channel]) {
        const music = ctx.client.music;
        const voice = channel;
        try {
            const queue = music.getQueue(voice.guild) ?? music.player.nodes.create(voice.guild.id, music.createQueueOptions(ctx.channel));
            await queue.connect(voice);
            return this.success(true);
        }
        catch (error) {
            ctx.noop(error);
            return this.success(false);
        }
    },
});
//# sourceMappingURL=joinVC.js.map