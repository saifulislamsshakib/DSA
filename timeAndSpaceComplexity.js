function findMax(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

console.log(findMax([12, 45, 7, 89, 23]));

// Time Complexity: $O(n)$
// Space Complexity: $O(1)$

function calculateSumAndAverage(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  let average = arr.length > 0 ? sum / arr.length : 0;

  return {
    sum: sum,
    average: average,
  };
}

// Example
const numbers = [10, 20, 30, 40, 50];

const result = calculateSumAndAverage(numbers);

console.log("Sum:", result.sum);
console.log("Average:", result.average);
