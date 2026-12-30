"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const loop_1 = require("../../utils/loop");
exports.default = new forgescript_1.NativeFunction({
    name: "$queueHistory",
    version: "1.0.0",
    description: "Returns the played tracks. Runs the code for every track, or uses a default line when no code is given",
    brackets: false,
    unwrap: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull queue from",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Guild,
        },
        {
            name: "index",
            description: "The index of the first track, starting at 0",
            rest: false,
            type: forgescript_1.ArgType.Number,
            default: 0
        },
        {
            name: "limit",
            description: "The amount of tracks to retrieve",
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
        {
            name: "separator",
            description: "The separator to use between each row, defaults to a new line",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: "\n"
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
            default: "track"
        },
        {
            name: "envPosition",
            description: "The variable name that holds the position, read with $env[<name>]. Defaults to `position`",
            rest: false,
            type: forgescript_1.ArgType.String,
            default: "position"
        },
    ],
    output: forgescript_1.ArgType.String,
    async execute(ctx) {
        const code = this.data.fields?.[4];
        const { args, return: rt } = await this.resolveMultipleArgs(ctx, 0, 1, 2, 3, 5, 6);
        if (!this.isValidReturnType(rt))
            return rt;
        const [guild, index, limit, sep, trackVar, positionVar] = args;
        const queue = ctx.client.music.getQueue(guild ?? ctx);
        if (!queue)
            return this.success();
        const start = Math.max(index || 0, 0);
        const tracks = queue.history.tracks.data.slice(start, limit ? start + limit : undefined);
        const result = await (0, loop_1.loopTracks)({
            ctx,
            tracks,
            code,
            trackVar,
            positionVar,
            start,
            run: (field) => this.resolveCode(ctx, field),
        });
        if (result.error)
            return result.error;
        return this.success(result.values.join(sep || "\n"));
    },
});
//# sourceMappingURL=queueHistory.js.map