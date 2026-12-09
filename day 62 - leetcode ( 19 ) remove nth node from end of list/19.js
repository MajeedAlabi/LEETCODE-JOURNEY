// PLAN ( APPROACH ONE ) => array + linked list reconstruction
// time complexity: O(n)
// space complexity: O(n)

// step 1: initialize an empty array to store the linked list values
// step 2: initialize current to head
// step 3: traverse the linked list and push each node value into the array
// step 4: initialize another array to store the remaining values
// step 5: loop through the values array and skip the element at values.length - n
// step 6: if the remaining values array is empty, return null
// step 7: create a new head node using the first remaining value
// step 8: initialize currentNode to newHead
// step 9: loop through the remaining values starting from index 1
// step 10: create a new node and connect it to currentNode
// step 11: move currentNode to the newly created node
// step 12: return newHead

const removeNthFromEnd = (head, n) => {
  const values = [];
  let current = head;

  while (current !== null) {
    values.push(current.val);
    current = current.next;
  }

  const remainingValues = [];

  for (let i = 0; i < values.length; i++) {
    if (i !== values.length - n) {
      remainingValues.push(values[i]);
    }
  }

  if (remainingValues.length === 0) {
    return null;
  }

  const newHead = {
    val: remainingValues[0],
    next: null,
  };

  let currentNode = newHead;

  for (let i = 1; i < remainingValues.length; i++) {
    currentNode.next = {
      val: remainingValues[i],
      next: null,
    };

    currentNode = currentNode.next;
  }

  return newHead;
};

// PLAN ( APPROACH TWO ) => two pointers + dummy node
// time complexity: O(n)
// space complexity: O(1)

// step 1: create a dummy node and point its next to head
// step 2: initialize fast and slow pointers to dummy
// step 3: move fast n steps ahead
// step 4: move fast and slow together until fast.next reaches null
// step 5: slow will now be pointing to the node before the target node
// step 6: remove the target node by making slow.next point to slow.next.next
// step 7: return dummy.next as the updated head

const removeNthFromEnd = (head, n) => {
  const dummy = {
    val: 0,
    next: head,
  };

  let fast = dummy;
  let slow = dummy;

  // Move fast n steps ahead
  for (let i = 0; i < n; i++) {
    fast = fast.next;
  }

  // Move both pointers until fast reaches the last node
  while (fast.next !== null) {
    fast = fast.next;
    slow = slow.next;
  }

  // Remove the target node
  slow.next = slow.next.next;

  return dummy.next;
};

// PLAN ( APPROACH THREE ) => two passes + list size
// time complexity: O(n)
// space complexity: O(1)

// step 1: initialize size to 0 and current to head
// step 2: traverse the linked list and increment size to calculate its length
// step 3: check if size equals n, return head.next to remove the first node
// step 4: calculate the previous node index using size - n - 1
// step 5: reset current to head
// step 6: traverse until current reaches the previous node index
// step 7: skip the target node using current.next = current.next.next
// step 8: return head

const removeNthFromEnd = (head, n) => {
  let size = 0;
  let current = head;

  // Pass 1: Calculate the linked list size
  while (current !== null) {
    size++;
    current = current.next;
  }

  // Handle removing the head node
  if (size === n) {
    return head.next;
  }

  // Find the node before the target node
  let targetIndex = size - n - 1;
  current = head;

  for (let i = 0; i < targetIndex; i++) {
    current = current.next;
  }

  // Remove the target node
  current.next = current.next.next;

  return head;
};
