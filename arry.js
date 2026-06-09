function calculateAverage(numbers) {
    let sum = numbers.reduce((total, num) => total + num, 0);
    return sum / numbers.length;
}

const nums = [10, 20, 30, 40, 50];

console.log("Average:", calculateAverage(nums));