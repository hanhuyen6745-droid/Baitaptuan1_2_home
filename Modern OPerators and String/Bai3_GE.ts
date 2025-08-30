const gameEvents: { [key: number]: string } = {
    17: '⚽ GOAL',
    36: '🔁 Substitution',
    47: '⚽ GOAL',
    61: '🔁 Substitution',
    64: '🟨 Yellow card',
    69: '🟥 Red card'
};

const events: string[] = [...new Set(Object.values(gameEvents))];
console.log(events);

delete gameEvents[64];
console.log(gameEvents);

console.log(`An event happened, on average, every ${90 / Object.keys(gameEvents).length} minutes`);

for (const [min, event] of Object.entries(gameEvents)) {
    const half: string = +min <= 45 ? 'FIRST' : 'SECOND';
    console.log(`[${half} HALF] ${min}: ${event}`);
}