import { ArgType, NativeFunction } from "@tryforge/forgescript";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    required: true;
    rest: false;
    type: ArgType.String;
}, {
    name: string;
    description: string;
    required: true;
    rest: false;
    type: ArgType.String;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    default: string;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Enum;
    enum: {
        readonly AUTO: "auto";
        readonly YOUTUBE: "youtube";
        readonly YOUTUBE_PLAYLIST: "youtubePlaylist";
        readonly SOUNDCLOUD_TRACK: "soundcloudTrack";
        readonly SOUNDCLOUD_PLAYLIST: "soundcloudPlaylist";
        readonly SOUNDCLOUD: "soundcloud";
        readonly SPOTIFY_SONG: "spotifySong";
        readonly SPOTIFY_ALBUM: "spotifyAlbum";
        readonly SPOTIFY_PLAYLIST: "spotifyPlaylist";
        readonly SPOTIFY_SEARCH: "spotifySearch";
        readonly FACEBOOK: "facebook";
        readonly VIMEO: "vimeo";
        readonly ARBITRARY: "arbitrary";
        readonly REVERBNATION: "reverbnation";
        readonly YOUTUBE_SEARCH: "youtubeSearch";
        readonly YOUTUBE_VIDEO: "youtubeVideo";
        readonly SOUNDCLOUD_SEARCH: "soundcloudSearch";
        readonly APPLE_MUSIC_SONG: "appleMusicSong";
        readonly APPLE_MUSIC_ALBUM: "appleMusicAlbum";
        readonly APPLE_MUSIC_PLAYLIST: "appleMusicPlaylist";
        readonly APPLE_MUSIC_SEARCH: "appleMusicSearch";
        readonly FILE: "file";
        readonly AUTO_SEARCH: "autoSearch";
        readonly DISCORD_PLAYER_BLOB: "discordPlayerBlob";
    };
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Number;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Boolean;
}, {
    name: string;
    description: string;
    type: ArgType.String;
    required: false;
    rest: true;
}], true, true>;
export default _default;
//# sourceMappingURL=searchTrack.d.ts.map