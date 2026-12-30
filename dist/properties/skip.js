"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkipProperties = exports.SkipProperty = void 0;
const forgescript_1 = require("@tryforge/forgescript");
const discord_player_1 = require("discord-player");
const convertEnum_1 = __importDefault(require("../utils/convertEnum"));
var SkipProperty;
(function (SkipProperty) {
    SkipProperty["reason"] = "reason";
    SkipProperty["description"] = "description";
})(SkipProperty || (exports.SkipProperty = SkipProperty = {}));
exports.SkipProperties = (0, forgescript_1.defineProperties)({
    reason: (i) => i?.reason ? (0, convertEnum_1.default)(discord_player_1.TrackSkipReason, i.reason) : null,
    description: (i) => i?.description,
});
//# sourceMappingURL=skip.js.map