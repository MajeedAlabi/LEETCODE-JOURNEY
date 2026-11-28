// const shortestSubarray = (nums, k) => {
//   let windowStart = 0;
//   let shortestSubArray = Infinity;
//   let currentRunningSum = 0;

//   if (nums.includes(k)) return 1;

//   for (let windowEnd = 0; windowEnd < nums.length; windowEnd++) {
//     currentRunningSum += nums[windowEnd];

//     while (currentRunningSum >= k) {
//       shortestSubArray = Math.min(
//         shortestSubArray,
//         windowEnd - windowStart + 1,
//       );
//       currentRunningSum -= nums[windowStart];
//       windowStart++;
//     }
//   }

//   return shortestSubArray === Infinity ? -1 : shortestSubArray;
// };

// console.log("s", shortestSubarray([54, -5, 53, -19, 85]));

const shortestSubarray = (nums, k) => {
  let windowStart = 0;
  let shortestSubArray = Infinity;
  let currentRunningSum = 0;
  let deque = [];

  if (nums.includes(k)) return 1;

  for (let windowEnd = 0; windowEnd < nums.length; windowEnd++) {
    let currentChar = nums[windowEnd];
    currentRunningSum += currentChar;

    if(windowEnd = 0 || currentChar > nums[windowEnd - 1]){
      deque.push([currentChar,windowEnd])
    }

    while()

    while (currentRunningSum >= k) {
      shortestSubArray = Math.min(
        shortestSubArray,
        windowEnd - windowStart + 1,
      );
      currentRunningSum -= nums[windowStart];
      windowStart++;
    }
  }

  return shortestSubArray === Infinity ? -1 : shortestSubArray;
};

console.log("s", shortestSubarray([2,7,3,-8,4,10],12));
