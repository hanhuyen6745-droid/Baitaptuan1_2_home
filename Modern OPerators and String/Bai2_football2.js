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
for (var _i = 0, _a = game.scored.entries(); _i < _a.length; _i++) {
    var _b = _a[_i], i = _b[0], player = _b[1];
    console.log("Goal ".concat(i + 1, ": ").concat(player));
}
var averageOdd = (game.odds.team1 + game.odds.x + game.odds.team2) / 3;
console.log("Average odd: ".concat(averageOdd.toFixed(2)));
console.log("Odd of victory ".concat(game.team1, ": ").concat(game.odds.team1));
console.log("Odd of draw: ".concat(game.odds.x));
console.log("Odd of victory ".concat(game.team2, ": ").concat(game.odds.team2));
var scorers = {};
for (var _c = 0, _d = game.scored; _c < _d.length; _c++) {
    var player = _d[_c];
    scorers[player] = (scorers[player] || 0) + 1;
}
console.log(scorers);
