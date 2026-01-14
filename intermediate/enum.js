// enums and literal types
// create enum
// string enum
var MovieGenre;
(function (MovieGenre) {
    MovieGenre["Action"] = "actiion";
    MovieGenre["Comedy"] = "comedy";
    MovieGenre["Drama"] = "darma";
    MovieGenre["Horror"] = "horror";
})(MovieGenre || (MovieGenre = {}));
var SubscriptionTier;
(function (SubscriptionTier) {
    SubscriptionTier["Free"] = "free";
    SubscriptionTier["Basic"] = "basic";
    SubscriptionTier["Premium"] = "premium";
})(SubscriptionTier || (SubscriptionTier = {}));
// numeric enum but custom 
var VideoQuality;
(function (VideoQuality) {
    VideoQuality[VideoQuality["SD"] = 480] = "SD";
    VideoQuality[VideoQuality["HD"] = 720] = "HD";
    VideoQuality[VideoQuality["FullHD"] = 1080] = "FullHD";
    VideoQuality[VideoQuality["UltraHD"] = 2160] = "UltraHD";
})(VideoQuality || (VideoQuality = {}));
// create funtions
function canWatchQality(UserTier, quality) {
    switch (UserTier) {
        case SubscriptionTier.Free:
            return quality <= VideoQuality.SD;
        case SubscriptionTier.Basic:
            return quality <= VideoQuality.HD;
        case SubscriptionTier.Premium:
            return quality <= VideoQuality.FullHD;
        default:
            return quality <= VideoQuality.UltraHD;
    }
}
console.log(canWatchQality(SubscriptionTier.Free, VideoQuality.SD));
var M = {
    id: 1,
    title: 'Dune',
    genre: MovieGenre.Drama,
    rating: 'PG',
    duration: 120
};
console.log(M);
