// PLAN ( APPROACH ONE ) => brute force + nested loops
// time complexity: O(n²)
// space complexity: O(1)

// step 1: loop through the array using the first loop
// step 2: use the second loop to compare the current number with every other number
// step 3: make sure i and j are not equal so we don't compare a number with itself
// step 4: check if the current number is double the other number
// step 5: if a matching pair is found, return true
// step 6: if all comparisons are completed without finding a match, return false

const checkIfExist = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (i !== j && arr[i] === arr[j] * 2) {
        return true;
      }
    }
  }

  return false;
};

// PLAN ( APPROACH TWO ) => hash set + array traversal
// time complexity: O(n)
// space complexity: O(n)

// step 1: create an empty set to store previously visited numbers
// step 2: loop through the array
// step 3: calculate half and double of the current number
// step 4: check if either half or double already exists in the set
// step 5: if either exists, return true
// step 6: otherwise, add the current number to the set
// step 7: if the loop finishes without finding a match, return false

const checkIfExist = (arr) => {
  const store = new Set();

  for (let i = 0; i < arr.length; i++) {
    let result = arr[i] / 2;
    let result2 = arr[i] * 2;

    if (store.has(result) || store.has(result2)) {
      return true;
    }
    store.add(arr[i]);
  }

  return false;
};
