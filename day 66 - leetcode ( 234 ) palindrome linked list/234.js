// PLAN ( APPROACH ONE ) => array + reverse + two comparisons
// time complexity: O(n)
// space complexity: O(n)

// step 1: initialize current to head and create an empty stack
// step 2: traverse the linked list and push every node value into the stack
// step 3: reset current to head
// step 4: reverse the stack to get the values in reverse order
// step 5: loop through the stack and compare each value with current.val
// step 6: if any values don't match, return false
// step 7: move current to the next node after every successful comparison
// step 8: if all values match, return true

const isPalindrome = (head) => {
  let current = head;
  let stack = [];

  while (current !== null) {
    stack.push(current.val);
    current = current.next;
  }
  current = head;
  stack.reverse();

  for (let i = 0; i < stack.length; i++) {
    if (stack[i] !== current.val) {
      return false;
    }
    current = current.next;
  }

  return true;
};

// PLAN ( APPROACH TWO ) => slow and fast pointers + reverse second half
// time complexity: O(n)
// space complexity: O(1)

// step 1: initialize slow and fast pointers to head
// step 2: move slow one step and fast two steps until fast reaches the end
// step 3: if fast is not null, the list has an odd length, so move slow one extra step to skip the middle node
// step 4: reverse the second half of the linked list using three pointers
// step 5: initialize firstHalf to head and secondHalf to the reversed second half
// step 6: traverse both halves and compare their node values
// step 7: if any values differ, return false
// step 8: if all values match, return true

const isPalindrome = (head) => {
  let slow = head;
  let fast = head;

  // find the middle
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // skip the middle node if the list has odd length
  if (fast !== null) {
    slow = slow.next;
  }

  // reverse the second half
  let secondHalf = reverseList(slow);

  // compare both halves
  let firstHalf = head;

  while (secondHalf !== null) {
    if (firstHalf.val !== secondHalf.val) {
      return false;
    }

    firstHalf = firstHalf.next;
    secondHalf = secondHalf.next;
  }

  return true;
};

const reverseList = (head) => {
  let prev = null;
  let current = head;

  while (current !== null) {
    let next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
};
