var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var game = {
    team1: 'Bayern Munich',
    team2: 'Borrussia Dortmund',
    players: [
        ['Neuer', 'Pavard', 'Martinez', 'Alaba', 'Davies', 'Kimmich', 'Goretzka', 'Coman', 'Muller', 'Gnarby', 'Lewandowski'],
        ['Burki', 'Schulz', 'Hummels', 'Akanji', 'Hakimi', 'Weigl', 'Witsel', 'Hazard', 'Brandt', 'Sancho', 'Gotze']
    ],
    score: '4:0',
    scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
    date: 'Nov 9th, 2037',
    odds: {
        team1: 1.33,
        x: 3.25,
        team2: 6.5
    }
};
var _a = game.players, players1 = _a[0], players2 = _a[1];
var gk = players1[0], fieldPlayers = players1.slice(1);
var allPlayers = __spreadArray(__spreadArray([], players1, true), players2, true);
var players1Final = __spreadArray(__spreadArray([], players1, true), ['Thiago', 'Coutinho', 'Perisic'], false);
var _b = game.odds, team1 = _b.team1, draw = _b.x, team2 = _b.team2;
function printGoals() {
    var players = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        players[_i] = arguments[_i];
    }
    console.log(players);
    console.log("".concat(players.length, " goals were scored"));
}
printGoals('Davies', 'Muller', 'Lewandowski', 'Kimmich');
printGoals.apply(void 0, game.scored);
team1 < team2 && console.log('Team 1 is more likely to win');
team2 < team1 && console.log('Team 2 is more likely to win');
