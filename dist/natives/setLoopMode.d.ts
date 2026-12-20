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
    type: ArgType.Enum;
    enum: {
        readonly OFF: 0;
        readonly TRACK: 1;
        readonly QUEUE: 2;
        readonly AUTOPLAY: 3;
    };
}], true, true>;
export default _default;
//# sourceMappingURL=setLoopMode.d.ts.map