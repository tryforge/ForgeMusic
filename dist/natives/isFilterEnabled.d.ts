import { ArgType, NativeFunction } from "@tryforge/forgescript";
import { FFMPEGFilter } from "../utils/constants";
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
    type: ArgType.Enum;
    enum: typeof FFMPEGFilter;
}], true, true>;
export default _default;
//# sourceMappingURL=isFilterEnabled.d.ts.map