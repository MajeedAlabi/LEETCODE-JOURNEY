// PLAN ( APPROACH ONE ) => arrays + BigInt + linked list reconstruction
// time complexity: O(n + m)
// space complexity: O(n + m)

// step 1: initialize two pointers to the heads of l1 and l2
// step 2: initialize two empty arrays to store the digits from both linked lists
// step 3: traverse l1 and use unshift to store its digits in reverse order
// step 4: traverse l2 and use unshift to store its digits in reverse order
// step 5: join each array into a string to recreate the original numbers
// step 6: convert both strings to BigInt and add them together to avoid number precision issues
// step 7: convert the sum into a string so we can access individual digits
// step 8: create a new linked list using the last digit of the sum as the head
// step 9: loop backwards through the remaining digits, starting from the second-to-last digit
// step 10: convert each digit to a Number and create a new node
// step 11: attach each new node to the current node using finalResult.next
// step 12: move finalResult forward to the newly created node
// step 13: return newNode as the head of the resulting linked list

const addTwoNumbers = (l1, l2) => {
  let list1 = l1;
  let list2 = l2;
  let values1 = [];
  let values2 = [];

  while (list1 !== null) {
    values1.unshift(list1.val);
    list1 = list1.next;
  }

  while (list2 !== null) {
    values2.unshift(list2.val);
    list2 = list2.next;
  }

  let sum = String(BigInt(values1.join("")) + BigInt(values2.join("")));

  const newNode = {
    val: Number(sum[sum.length - 1]),
    next: null,
  };

  let finalResult = newNode;

  for (let i = sum.length - 2; i >= 0; i--) {
    finalResult.next = { val: Number(sum[i]), next: null };
    finalResult = finalResult.next;
  }

  return newNode;
};
