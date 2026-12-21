/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseCommandManager } from "@tryforge/forgescript"
import type { GuildQueueEvent } from "discord-player"

/**
 * The handler name used to register the music events and commands.
 */
export const HandlerName = "ForgeMusicEvents"

/**
 * The command manager used by this extension.
 */
export class MusicCommandManager extends BaseCommandManager<GuildQueueEvent> {
    handlerName = HandlerName
}
