/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

export enum FFMPEGFilter {
    Bassboost = "bassboost",
    BassboostLow = "bassboost_low",
    BassboostHigh = "bassboost_high",
    "8D" = "8D",
    Vaporwave = "vaporwave",
    Nightcore = "nightcore",
    Lofi = "lofi",
    Phaser = "phaser",
    Tremolo = "tremolo",
    Vibrato = "vibrato",
    Reverse = "reverse",
    Treble = "treble",
    Normalizer = "normalizer",
    Normalizer2 = "normalizer2",
    Surrounding = "surrounding",
    Pulsator = "pulsator",
    Subboost = "subboost",
    Karaoke = "karaoke",
    Flanger = "flanger",
    Gate = "gate",
    Haas = "haas",
    Mcompand = "mcompand",
    Mono = "mono",
    Mstlr = "mstlr",
    Mstrr = "mstrr",
    Compressor = "compressor",
    Expander = "expander",
    Softlimiter = "softlimiter",
    Chorus = "chorus",
    Chorus2d = "chorus2d",
    Chorus3d = "chorus3d",
    Fadein = "fadein",
    Dim = "dim",
    Earrape = "earrape",
    Silenceremove = "silenceremove",
}

export enum EqualizerProperty {
    band = "band",
    gain = "gain"
}

export enum ReverbProperty {
    roomSize = "roomSize",
    damping = "damping",
    wetLevel = "wetLevel",
    dryLevel = "dryLevel"
}

export enum CompressorProperty {
    threshold = "threshold",
    ratio = "ratio",
    attack = "attack",
    release = "release",
    makeupGain = "makeupGain",
    kneeWidth = "kneeWidth"
}

export enum SeekProperty {
    currentPosition = "currentPosition",
    seekTarget = "seekTarget",
    totalDuration = "totalDuration"
}