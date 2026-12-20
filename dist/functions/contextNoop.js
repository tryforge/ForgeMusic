"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const forgescript_1 = require("@tryforge/forgescript");
function default_1(...args) {
    if (this.hasDisabledConsoleErrors())
        return;
    forgescript_1.Logger.error("[ForgeMusic]", ...args);
}
//# sourceMappingURL=contextNoop.js.map