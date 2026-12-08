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
