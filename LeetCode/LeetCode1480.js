// Example 1:

// Input:
// const nums = [1, 2, 3, 4];

// Output: [1,3,6,10]
// Explanation: Running sum is obtained as follows: [1, 1+2, 1+2+3, 1+2+3+4].

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var runningSum = function (nums) {
  let output = [];
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum = sum + nums[i];
    output.push(sum);
  }
  return output;
};
console.log(runningSum([1, 2, 3, 4]));
