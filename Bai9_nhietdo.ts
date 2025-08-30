function printForecast(arr: number[]): void {
    let output: string = "";
    for (let i = 0; i < arr.length; i++) {
        output += `... ${arr[i]}°C in ${i + 1} days `;
    }
    console.log(output);
}

const data1: number[] = [17, 21, 23];
const data2: number[] = [12, 5, -5, 0, 4];

console.log("Data 1:");
printForecast(data1);
console.log("\nData 2:");
printForecast(data2);