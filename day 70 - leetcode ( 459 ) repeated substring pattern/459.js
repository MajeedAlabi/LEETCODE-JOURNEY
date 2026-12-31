// PLAN ( APPROACH ONE ) => divider + substring comparison
// time complexity: O(n²)
// space complexity: O(n) for the reference substring

// step 1: initialize divider to 2 because the substring must repeat at least twice
// step 2: initialize result to false
// step 3: use a while loop to test possible repetition counts from 2 up to the string length
// step 4: check if the string length is evenly divisible by divider
// step 5: if it is, calculate the size of each substring by dividing s.length by divider
// step 6: extract the first substring using slice and store it as referenceChar
// step 7: set result to true because we will assume the pattern is valid until a mismatch is found
// step 8: loop through the remaining string in chunks using the substring length as the increment
// step 9: compare each chunk against referenceChar
// step 10: if a chunk does not match, set result to false and break out of the inner loop
// step 11: increment divider to test the next possible repetition count
// step 12: stop checking once a valid repeating pattern is found or all possible repetition counts have been tested
// step 13: return result

const repeatedSubstringPattern = (s) => {
  let divider = 2;
  let result = false;

  while (divider <= s.length && !result) {
    if (s.length % divider === 0) {
      let sMidPoint = s.length / divider;
      let referenceChar = s.slice(0, sMidPoint);

      result = true;

      for (let i = sMidPoint; i < s.length; i += sMidPoint) {
        if (referenceChar !== s.slice(i, i + sMidPoint)) {
          result = false;
          break;
        }
      }
    }

    divider++;
  }

  return result;
};

// PLAN ( APPROACH TWO ) => divider + substring repetition + string comparison
// time complexity: O(n²)
// space complexity: O(n) for the generated string

// step 1: initialize divider to 2 because the substring must repeat at least twice
// step 2: initialize result to false
// step 3: use a while loop to test possible repetition counts from 2 up to the string length
// step 4: check if s.length is evenly divisible by divider
// step 5: if it is, calculate the substring length by dividing s.length by divider
// step 6: extract the first substring using slice and store it as referenceChar
// step 7: use repeat(divider) to recreate the expected string by repeating referenceChar the required number of times
// step 8: compare the recreated string with the original string s
// step 9: if both strings match, set result to true
// step 10: increment divider to test the next possible repetition count
// step 11: stop checking once a valid repeating pattern is found or all possible repetition counts have been tested
// step 12: return result

const repeatedSubstringPattern = (s) => {
  let divider = 2;
  let result = false;

  while (divider <= s.length && !result) {
    if (s.length % divider === 0) {
      let sMidPoint = s.length / divider;
      let referenceChar = s.slice(0, sMidPoint);

      if (referenceChar.repeat(divider) === s) {
        result = true;
      }
    }

    divider++;
  }

  return result;
};
