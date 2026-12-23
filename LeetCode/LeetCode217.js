// তোমাকে একটি সংখ্যার অ্যারে (nums) দেওয়া হবে। তোমাকে চেক করে বলতে হবে অ্যারেতে কোনো একটি সংখ্যা অন্তত ২ বার (বা তার বেশি) আছে কি না।

// যদি কোনো ডুপ্লিকেট সংখ্যা থাকে -> true রিটার্ন করবে।

// যদি সব সংখ্যা আলাদা আলাদা হয় -> false রিটার্ন করবে।

// উদাহরণ ১:

// ইনপুট: nums = [1, 2, 3, 1]

// আউটপুট: true (কারণ 1 সংখ্যাটি ২ বার আছে)

// optimized soloution
var containsDuplicate = function (nums) {
  let seen = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (seen.has(nums[i])) {
      return true;
    }

    seen.add(nums[i]);
  }

  return false;
};

// normal solution
var containsDuplicate = function (nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        return true;
      }
    }
  }

  return false;
};

console.log(containsDuplicate([1, 2, 3, 1]));
