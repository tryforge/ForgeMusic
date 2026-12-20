/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseCommandManager } from "@tryforge/forgescript"
import type { GuildQueueEvent } from "discord-player"

/**
 * Handler name used to register the music events and commands.
 */
export const HandlerName = "ForgeMusicEvents"

/**
 * Stores the commands that run when a music event is emitted.
 */
export class MusicCommandManager extends BaseCommandManager<GuildQueueEvent> {
    handlerName = HandlerName
}
