"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const loop_1 = require("../../utils/loop");
exports.default = new forgescript_1.NativeFunction({
    name: "$searchTrack",
    version: "1.0.0",
    description: "Searches for tracks using the given query",
    aliases: ["$searchTracks"],
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "query",
            description: "The track name or URL to be searched",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "index",
            description: "The index of the first result, starting at 0",
            rest: false,
            type: forgescript_1.ArgType.Number,
            default: 0,
        },
        {
            name: "limit",
            description: "The maximum number of results to return",
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
        {
            name: "addToPlayer",
            description: "Whether to add the results to the queue",
            rest: false,
            type: forgescript_1.ArgType.Boolean,
            default: false,
        },
        {
            name: "separator",
            description: "The separator to use between each result, defaults to a new line",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: "\n",
        },
        {
            name: "code",
            description: "The code to execute for each track, remember to use $return",
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "envTrack",
            description: "The variable name that holds the track, read with $env[<name>;<property>]. Defaults to `track`",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: "track",
        },
        {
            name: "envPosition",
            description: "The variable name that holds the position, read with $env[<name>]. Defaults to `position`",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: "position",
        },
    ],
    output: forgescript_1.ArgType.String,
    async execute(ctx) {
        const code = this.data.fields[5];
        const { args, return: rt } = await this.resolveMultipleArgs(ctx, 0, 1, 2, 3, 4, 6, 7);
        if (!this.isValidReturnType(rt))
            return rt;
        const [query, index, limit, addToPlayer, sep, trackVar, positionVar] = args;
        const music = ctx.client.music;
        await music.ready;
        const result = await music.player.search(query, {
            ...ctx.searchOptions,
            requestedBy: addToPlayer ? ctx.user ?? undefined : undefined,
        }).catch(ctx.noop);
        ctx.clearSearchOptions();
        const start = Math.max(index || 0, 0);
        const tracks = result?.tracks.slice(start, limit ? start + limit : undefined);
        if (!tracks?.length)
            return this.success();
        if (addToPlayer && ctx.guild) {
            const queue = music.getQueue(ctx) ??
                music.player.nodes.create(ctx.guild.id, music.createQueueOptions(ctx.channel));
            queue.addTrack(tracks);
        }
        const looped = await (0, loop_1.loopTracks)({
            ctx,
            tracks,
            code,
            trackVar,
            positionVar,
            start,
            run: (field) => this.resolveCode(ctx, field),
        });
        if (looped.error)
            return looped.error;
        return this.success(looped.values.join(sep || "\n"));
    },
});
//# sourceMappingURL=searchTrack.js.map