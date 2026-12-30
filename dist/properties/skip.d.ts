import { TrackSkipReason } from "discord-player";
export declare enum SkipProperty {
    reason = "reason",
    description = "description"
}
export declare const SkipProperties: import("@tryforge/forgescript").Properties<typeof SkipProperty, {
    reason: TrackSkipReason;
    description: string;
} | undefined>;
//# sourceMappingURL=skip.d.ts.map