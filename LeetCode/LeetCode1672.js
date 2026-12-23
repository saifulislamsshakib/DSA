// solve itInput:const accounts = [[1, 2, 3], [3, 2, 1]];Output: 6
// Explanation:
// 1st customer has wealth = 1 + 2 + 3 = 6
// 2nd customer has wealth = 3 + 2 + 1 = 6
// Both customers are considered the richest with a wealth of 6 each, so return 6

var maximumWealth = function (accounts) {
  let maxWealth = 0;

  for (let i = 0; i < accounts.length; i++) {
    let currentWealth = 0;
    for (let j = 0; j < accounts[i].length; j++) {
      currentWealth = currentWealth + accounts[i][j];
    }

    if (currentWealth > maxWealth) {
      maxWealth = currentWealth;
    }
  }

  return maxWealth;
};

const accounts = [
  [1, 2, 3],
  [3, 2, 1],
];
console.log(maximumWealth(accounts)); // Output: 6
