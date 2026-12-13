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
