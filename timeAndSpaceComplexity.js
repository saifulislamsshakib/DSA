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

function calculateAverage(arr) {
  if (arr.length === 0) return 0;

  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  let average = sum / arr.length;

  return average;
}

// Function call
let numbers = [10, 20, 30, 40, 50];

console.log("Average:", calculateAverage(numbers));
