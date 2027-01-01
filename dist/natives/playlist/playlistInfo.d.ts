import { ArgType, NativeFunction } from "@tryforge/forgescript";
import { PlaylistProperty } from "../../properties/playlist";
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
    enum: typeof PlaylistProperty;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
}], true, false>;
export default _default;
//# sourceMappingURL=playlistInfo.d.ts.map