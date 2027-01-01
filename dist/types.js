"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeekProperty = exports.CompressorProperty = exports.ReverbProperty = exports.EqualizerProperty = exports.FFMPEGFilter = void 0;
var FFMPEGFilter;
(function (FFMPEGFilter) {
    FFMPEGFilter["Bassboost"] = "bassboost";
    FFMPEGFilter["BassboostLow"] = "bassboost_low";
    FFMPEGFilter["BassboostHigh"] = "bassboost_high";
    FFMPEGFilter["8D"] = "8D";
    FFMPEGFilter["Vaporwave"] = "vaporwave";
    FFMPEGFilter["Nightcore"] = "nightcore";
    FFMPEGFilter["Lofi"] = "lofi";
    FFMPEGFilter["Phaser"] = "phaser";
    FFMPEGFilter["Tremolo"] = "tremolo";
    FFMPEGFilter["Vibrato"] = "vibrato";
    FFMPEGFilter["Reverse"] = "reverse";
    FFMPEGFilter["Treble"] = "treble";
    FFMPEGFilter["Normalizer"] = "normalizer";
    FFMPEGFilter["Normalizer2"] = "normalizer2";
    FFMPEGFilter["Surrounding"] = "surrounding";
    FFMPEGFilter["Pulsator"] = "pulsator";
    FFMPEGFilter["Subboost"] = "subboost";
    FFMPEGFilter["Karaoke"] = "karaoke";
    FFMPEGFilter["Flanger"] = "flanger";
    FFMPEGFilter["Gate"] = "gate";
    FFMPEGFilter["Haas"] = "haas";
    FFMPEGFilter["Mcompand"] = "mcompand";
    FFMPEGFilter["Mono"] = "mono";
    FFMPEGFilter["Mstlr"] = "mstlr";
    FFMPEGFilter["Mstrr"] = "mstrr";
    FFMPEGFilter["Compressor"] = "compressor";
    FFMPEGFilter["Expander"] = "expander";
    FFMPEGFilter["Softlimiter"] = "softlimiter";
    FFMPEGFilter["Chorus"] = "chorus";
    FFMPEGFilter["Chorus2d"] = "chorus2d";
    FFMPEGFilter["Chorus3d"] = "chorus3d";
    FFMPEGFilter["Fadein"] = "fadein";
    FFMPEGFilter["Dim"] = "dim";
    FFMPEGFilter["Earrape"] = "earrape";
    FFMPEGFilter["Silenceremove"] = "silenceremove";
})(FFMPEGFilter || (exports.FFMPEGFilter = FFMPEGFilter = {}));
var EqualizerProperty;
(function (EqualizerProperty) {
    EqualizerProperty["band"] = "band";
    EqualizerProperty["gain"] = "gain";
})(EqualizerProperty || (exports.EqualizerProperty = EqualizerProperty = {}));
var ReverbProperty;
(function (ReverbProperty) {
    ReverbProperty["roomSize"] = "roomSize";
    ReverbProperty["damping"] = "damping";
    ReverbProperty["wetLevel"] = "wetLevel";
    ReverbProperty["dryLevel"] = "dryLevel";
})(ReverbProperty || (exports.ReverbProperty = ReverbProperty = {}));
var CompressorProperty;
(function (CompressorProperty) {
    CompressorProperty["threshold"] = "threshold";
    CompressorProperty["ratio"] = "ratio";
    CompressorProperty["attack"] = "attack";
    CompressorProperty["release"] = "release";
    CompressorProperty["makeupGain"] = "makeupGain";
    CompressorProperty["kneeWidth"] = "kneeWidth";
})(CompressorProperty || (exports.CompressorProperty = CompressorProperty = {}));
var SeekProperty;
(function (SeekProperty) {
    SeekProperty["currentPosition"] = "currentPosition";
    SeekProperty["seekTarget"] = "seekTarget";
    SeekProperty["totalDuration"] = "totalDuration";
})(SeekProperty || (exports.SeekProperty = SeekProperty = {}));
//# sourceMappingURL=types.js.map