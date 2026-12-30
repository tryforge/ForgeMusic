/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { defineProperties } from "@tryforge/forgescript"
import { TrackSkipReason } from "discord-player"
import type { ExtendedStates } from "../structures"
import convertEnum from "../utils/convertEnum"

export enum SkipProperty {
    reason = "reason",
    description = "description"
}

export const SkipProperties = defineProperties<typeof SkipProperty, ExtendedStates["skip"]>({
    reason: (i) => i?.reason ? convertEnum(TrackSkipReason, i.reason) : null,
    description: (i) => i?.description,
})