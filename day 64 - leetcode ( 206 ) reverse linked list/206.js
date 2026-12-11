// PLAN ( APPROACH ONE ) => approach two is recommended for interviews => array + linked list reconstruction
// time complexity: O(n)
// space complexity: O(n)

// step 1: check if head is null, if so return null
// step 2: initialize current to head and create an empty stack array
// step 3: traverse the linked list and push each node's value into the stack
// step 4: reverse the stack array to get the values in reverse order
// step 5: create a new linked list using the first value as the new head
// step 6: initialize currentNode to newHead
// step 7: loop through the remaining values and create new nodes
// step 8: connect each new node using currentNode.next
// step 9: move currentNode forward after connecting each node
// step 10: return newHead

const reverseList = (head) => {
  if (head === null) return null;

  let current = head;
  let stack = [];

  while (current !== null) {
    stack.push(current.val);
    current = current.next;
  }

  stack.reverse();

  const newHead = {
    val: stack[0],
    next: null,
  };

  let currentNode = newHead;

  for (let i = 1; i < stack.length; i++) {
    currentNode.next = {
      val: stack[i],
      next: null,
    };

    currentNode = currentNode.next;
  }

  return newHead;
};

// PLAN ( APPROACH TWO ) => recommended for interviews => in-place reversal + three pointers
// time complexity: O(n)
// space complexity: O(1)

// step 1: initialize prev to null and current to head
// step 2: loop while current is not null
// step 3: store current.next in next so we don't lose the remaining list
// step 4: reverse the current node's connection using current.next = prev
// step 5: move prev to current
// step 6: move current to next
// step 7: repeat until current becomes null
// step 8: return prev as the new head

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
