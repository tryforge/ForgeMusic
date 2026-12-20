/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { type Context, Logger } from "@tryforge/forgescript"

export default function (this: Context, ...args: any[]) {
    if (this.hasDisabledConsoleErrors()) return
    Logger.error("[ForgeMusic]", ...args)
}
