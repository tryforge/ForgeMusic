import { ArgType, NativeFunction } from "@tryforge/forgescript";
import { TrackProperty } from "../../properties/track";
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
    type: ArgType.Number;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Enum;
    enum: typeof TrackProperty;
}], true, true>;
export default _default;
//# sourceMappingURL=queueTrackInfo.d.ts.map