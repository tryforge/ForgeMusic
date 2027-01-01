"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.Channel,
            check: (i) => i.isVoiceBased(),
        },
        {
            name: "query",
            description: "The track name or URL to be searched",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.String,
        },
    ],
    output: forgescript_1.ArgType.Boolean,
    async execute(ctx, [voice, query]) {
        const music = ctx.client.music;
        await music.ready;
        const options = ctx.searchOptions;
        ctx.clearSearchOptions();
        try {
            await music.player.play(voice, query, {
                ...options,
                nodeOptions: music.createQueueOptions(ctx.channel),
                requestedBy: ctx.user ?? undefined
            });
            return this.success(true);
        }
        catch (error) {
            ctx.noop(error);
            return this.success(false);
        }
    },
});
//# sourceMappingURL=playTrack.js.map