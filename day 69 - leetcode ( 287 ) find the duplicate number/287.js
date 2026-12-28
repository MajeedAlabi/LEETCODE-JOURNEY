// PLAN ( APPROACH ONE ) => hash set (not recommended because the question wnats space complexity to be O(1) )
// time complexity: O(n)
// space complexity: O(n)

// step 1: initialize an empty Set to store numbers we have already visited
// step 2: loop through the nums array
// step 3: check if the current number already exists in the Set
// step 4: if the number exists, return it because we have found a duplicate
// step 5: if the number does not exist, add it to the Set
// step 6: continue until a duplicate is found

const findDuplicate = (nums) => {
  const seen = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (seen.has(nums[i])) {
      return nums[i];
    }
    seen.add(nums[i]);
  }
};

// PLAN ( APPROACH TWO ) => floyd's tortoise and hare (cycle detection)
// time complexity: O(n)
// space complexity: O(1)

// step 1: initialize slow and fast to nums[0]
// step 2: move slow one position using nums[slow]
// step 3: move fast two positions using nums[nums[fast]]
// step 4: while slow and fast are not equal, continue moving slow one position and fast two positions
// step 5: once they meet, reset slow to nums[0]
// step 6: while slow and fast are not equal, move both pointers one position at a time
// step 7: return slow because their second meeting point represents the duplicate number

const findDuplicate = (nums) => {
  let slow = nums[0];
  let fast = nums[0];

  slow = nums[slow];
  fast = nums[nums[fast]];

  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[nums[fast]];
  }

  slow = nums[0];

  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }

  return slow;
};
