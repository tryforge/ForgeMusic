import { ArgType, NativeFunction } from "@tryforge/forgescript";
import { EqualizerProperty } from "../../types";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    required: true;
    rest: false;
    type: ArgType.Enum;
    enum: typeof EqualizerProperty;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    default: string;
}], true, false>;
export default _default;
//# sourceMappingURL=newEqualizer.d.ts.map