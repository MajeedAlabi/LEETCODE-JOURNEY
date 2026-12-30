// const repeatedSubstringPattern = (s) => {
//   if (s.length % 2 === 1) {
//     return false;
//   }

//   let referenceLength = s.length;

//   while (referenceLength > 0) {
//     let midInt = referenceLength / 2;
//     if (s.slice(0, midInt) === s.slice(midInt, referenceLength)) {
//       return true;
//     }
//     referenceLength = midInt;
//   }

//   return false;
// };

// const repeatedSubstringPattern = (s) => {
//   const store = new Map();

//   for (let i = 0; i < s.length; i++) {
//     if (store.has(s[i])) {
//       const value = store.get(s[i]);
//       store.set(s[i], value + 1);
//     } else {
//       store.set(s[i], 1);
//     }
//   }
//   const result = [];
//   for (const [char, val] of store) {
//     result.push(val);
//   }

//   return result.every((x) => x === result[0]);
// };

// console.log("first", repeatedSubstringPattern("abcabcacabc"));

const repeatedSubstringPattern = (s) => {
  let referenceLength = 1;
  let referenceValue = s.slice(0, referenceLength);
  let result = false;

  for (let i = referenceLength; i < s.length; i += referenceLength) {
    if (referenceValue !== s.slice(i, i + referenceLength)) {
      referenceLength++;
      referenceValue = s.slice(0, referenceLength);
      i = referenceLength;
    }
  }



  return referenceLength !== s.length;
};
