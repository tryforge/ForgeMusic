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
    rest: false;
    type: ArgType.Enum;
    enum: typeof TrackProperty;
}], true, false>;
export default _default;
//# sourceMappingURL=previousTrackInfo.d.ts.map