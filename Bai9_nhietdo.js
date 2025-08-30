function printForecast(arr) {
    var output = "";
    for (var i = 0; i < arr.length; i++) {
        output += "... ".concat(arr[i], "\u00B0C in ").concat(i + 1, " days ");
    }
    console.log(output);
}
var data1 = [17, 21, 23];
var data2 = [12, 5, -5, 0, 4];
console.log("Data 1:");
printForecast(data1);
console.log("\nData 2:");
printForecast(data2);
