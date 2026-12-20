/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { generateMetadata } from "@tryforge/forgescript"
import { HandlerName } from "./managers/MusicCommandManager"

generateMetadata(
    `${__dirname}/natives`,
    "natives",
    HandlerName,
    undefined,
    undefined,
    `${__dirname}/events`
)
