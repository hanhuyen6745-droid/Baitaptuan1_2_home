var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var gameEvents = {
    17: '⚽ GOAL',
    36: '🔁 Substitution',
    47: '⚽ GOAL',
    61: '🔁 Substitution',
    64: '🟨 Yellow card',
    69: '🟥 Red card'
};
var events = __spreadArray([], new Set(Object.values(gameEvents)), true);
console.log(events);
delete gameEvents[64];
console.log(gameEvents);
console.log("An event happened, on average, every ".concat(90 / Object.keys(gameEvents).length, " minutes"));
for (var _i = 0, _a = Object.entries(gameEvents); _i < _a.length; _i++) {
    var _b = _a[_i], min = _b[0], event_1 = _b[1];
    var half = +min <= 45 ? 'FIRST' : 'SECOND';
    console.log("[".concat(half, " HALF] ").concat(min, ": ").concat(event_1));
}
