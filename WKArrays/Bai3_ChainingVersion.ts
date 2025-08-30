const calcAverageHumanAge = (ages: number[]): number =>
  ages
    .map((age) => (age <= 2 ? 2 * age : 16 + age * 4))
    .filter((age) => age >= 18)
    .reduce((sum, age, _, arr) => sum + age / arr.length, 0);

const data1: number[] = [5, 2, 4, 1, 15, 8, 3];
const data2: number[] = [16, 6, 10, 5, 6, 1, 4];

console.log("Data 1 Average:", calcAverageHumanAge(data1).toFixed(1)); // ≈ 43.3
console.log("Data 2 Average:", calcAverageHumanAge(data2).toFixed(1)); // ≈ 47.3
