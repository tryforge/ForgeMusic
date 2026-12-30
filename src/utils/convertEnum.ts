/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { EnumLike } from "@tryforge/forgescript"

/**
 * Converts an enum string value into an enum key.
 * @param en The enum to convert the value into.
 * @param value The value to convert.
 */
export default function <Enum extends EnumLike>(en: Enum, value: Enum[keyof Enum]) {
    return (Object.keys(en) as (keyof Enum)[]).find((key) => en[key] === value)
}