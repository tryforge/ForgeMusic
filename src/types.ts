/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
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

export type CommonResamplerFilterPreset = "vaporwave" | "nightcore"

export type DSPFilter = "8D" | "Tremolo" | "Vibrato"

export type EqualizerBand = { band: number, gain: number }

export type ReverbParameters = {
    roomSize: number
    damping: number
    wetLevel: number
    dryLevel: number
}

export type CompressorParameters = {
    threshold: number
    ratio: number
    attack: number
    release: number
    makeupGain: number
    kneeWidth: number
}