import type { BaseChannel, VoiceBasedChannel } from "discord.js";
import { ArgType, NativeFunction } from "@tryforge/forgescript";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    required: true;
    rest: false;
    type: ArgType.Channel;
    check: (i: BaseChannel) => i is VoiceBasedChannel;
}, {
    name: string;
    description: string;
    required: true;
    rest: false;
    type: ArgType.String;
}], true, true>;
export default _default;
//# sourceMappingURL=playTrack.d.ts.map