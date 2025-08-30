function calcAverageHumanAge(ages: number[]): number {
  const humanAges: number[] = ages.map((age) =>
    age <= 2 ? 2 * age : 16 + age * 4
  );
  const adults: number[] = humanAges.filter((age) => age >= 18);
  return adults.length
    ? adults.reduce((sum, age) => sum + age, 0) / adults.length
    : 0;
}

const data1: number[] = [5, 2, 4, 1, 15, 8, 3];
const data2: number[] = [16, 6, 10, 5, 6, 1, 4];

console.log("Data 1 Average:", calcAverageHumanAge(data1).toFixed(1)); // ≈ 43.3
console.log("Data 2 Average:", calcAverageHumanAge(data2).toFixed(1)); // ≈ 47.3
