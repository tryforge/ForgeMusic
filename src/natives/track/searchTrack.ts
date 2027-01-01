/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import type { GuildTextBasedChannel } from "discord.js"
import { ArgType, type IExtendedCompiledFunctionField, NativeFunction } from "@tryforge/forgescript"
import { loopTracks } from "../../utils/loop"

export default new NativeFunction({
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
            type: ArgType.String,
        },
        {
            name: "index",
            description: "The index of the first result, starting at 0",
            rest: false,
            type: ArgType.Number,
            default: 0,
        },
        {
            name: "limit",
            description: "The maximum number of results to return",
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "addToPlayer",
            description: "Whether to add the results to the queue",
            rest: false,
            type: ArgType.Boolean,
            default: false,
        },
        {
            name: "separator",
            description: "The separator to use between each result, defaults to a new line",
            rest: false,
            type: ArgType.String,
            default: "\n",
        },
        {
            name: "code",
            description: "The code to execute for each track, remember to use $return",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "envTrack",
            description: "The variable name that holds the track, read with $env[<name>;<property>]. Defaults to `track`",
            rest: false,
            type: ArgType.String,
            default: "track",
        },
        {
            name: "envPosition",
            description: "The variable name that holds the position, read with $env[<name>]. Defaults to `position`",
            rest: false,
            type: ArgType.String,
            default: "position",
        },
    ],
    output: ArgType.String,
    async execute(ctx) {
        const code = this.data.fields[5] as IExtendedCompiledFunctionField | undefined

        const { args, return: rt } = await this.resolveMultipleArgs(ctx, 0, 1, 2, 3, 4, 6, 7)
        if (!this.isValidReturnType(rt)) return rt
        const [query, index, limit, addToPlayer, sep, trackVar, positionVar] = args

        const music = ctx.client.music
        await music.ready

        const result = await music.player.search(query, {
            ...ctx.searchOptions,
            requestedBy: addToPlayer ? ctx.user ?? undefined : undefined,
        }).catch(ctx.noop)

        ctx.clearSearchOptions()

        const start = Math.max(index || 0, 0)
        const tracks = result?.tracks.slice(start, limit ? start + limit : undefined)
        if (!tracks?.length) return this.success()

        if (addToPlayer && ctx.guild) {
            const queue =
                music.getQueue(ctx) ??
                music.player.nodes.create(ctx.guild.id, music.createQueueOptions(ctx.channel as GuildTextBasedChannel))
            queue.addTrack(tracks)
        }

        const looped = await loopTracks({
            ctx,
            tracks,
            code,
            trackVar,
            positionVar,
            start,
            run: (field) => this.resolveCode(ctx, field),
        })
        if (looped.error) return looped.error

        return this.success(looped.values.join(sep || "\n"))
    },
})