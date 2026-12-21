import type { TextBasedChannel } from "discord.js";
import { ArgType, NativeFunction } from "@tryforge/forgescript";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    required: true;
    rest: false;
    type: ArgType.Guild;
}, {
    name: string;
    description: string;
    required: true;
    rest: false;
    type: ArgType.TextChannel;
    check: (i: TextBasedChannel) => i is import("discord.js").NewsChannel | import("discord.js").StageChannel | import("discord.js").TextChannel | import("discord.js").PublicThreadChannel<boolean> | import("discord.js").PrivateThreadChannel | import("discord.js").VoiceChannel;
}], true, true>;
export default _default;
//# sourceMappingURL=setQueueChannel.d.ts.map