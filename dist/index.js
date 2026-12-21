"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueRepeatMode = exports.QueryType = exports.GuildQueueEvent = exports.DefaultExtractors = exports.AttachmentExtractor = void 0;
const extractor_1 = require("@discord-player/extractor");
Object.defineProperty(exports, "AttachmentExtractor", { enumerable: true, get: function () { return extractor_1.AttachmentExtractor; } });
Object.defineProperty(exports, "DefaultExtractors", { enumerable: true, get: function () { return extractor_1.DefaultExtractors; } });
const discord_player_1 = require("discord-player");
Object.defineProperty(exports, "GuildQueueEvent", { enumerable: true, get: function () { return discord_player_1.GuildQueueEvent; } });
Object.defineProperty(exports, "QueryType", { enumerable: true, get: function () { return discord_player_1.QueryType; } });
Object.defineProperty(exports, "QueueRepeatMode", { enumerable: true, get: function () { return discord_player_1.QueueRepeatMode; } });
__exportStar(require("./handlers"), exports);
__exportStar(require("./managers"), exports);
__exportStar(require("./structures"), exports);
__exportStar(require("./types"), exports);
//# sourceMappingURL=index.js.map