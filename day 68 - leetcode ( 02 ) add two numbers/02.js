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

// PLAN ( APPROACH TWO ) => two pointers + carry + dummy node
// time complexity: O(max(n, m))
// space complexity: O(1) auxiliary space, excluding the resulting linked list

// step 1: create a dummy node to serve as the starting point of the result linked list
// step 2: initialize current to the dummy node
// step 3: initialize carry to 0
// step 4: loop while l1 or l2 is not null, or carry is greater than 0
// step 5: initialize sum with the current carry
// step 6: if l1 is not null, add its current value to sum and move l1 to the next node
// step 7: if l2 is not null, add its current value to sum and move l2 to the next node
// step 8: calculate the new carry using Math.floor(sum / 10)
// step 9: calculate the digit to store in the new node using sum % 10
// step 10: create a new node with the calculated digit and attach it to current.next
// step 11: move current forward to the newly created node
// step 12: continue until both lists are exhausted and there is no remaining carry
// step 13: return dummy.next as the head of the resulting linked list

const addTwoNumbers = (l1, l2) => {
  const dummy = { val: 0, next: null };

  let current = dummy;
  let carry = 0;

  while (l1 !== null || l2 !== null || carry > 0) {
    let sum = carry;

    if (l1 !== null) {
      sum += l1.val;
      l1 = l1.next;
    }

    if (l2 !== null) {
      sum += l2.val;
      l2 = l2.next;
    }

    carry = Math.floor(sum / 10);

    current.next = {
      val: sum % 10,
      next: null,
    };

    current = current.next;
  }

  return dummy.next;
};
