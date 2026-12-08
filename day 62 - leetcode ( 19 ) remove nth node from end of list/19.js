// PLAN ( APPROACH ONE ) => array + linked list reconstruction
// time complexity: O(n)
// space complexity: O(n)

// step 1: initialize an empty stack to store the linked list values
// step 2: initialize current to head
// step 3: traverse the linked list and push each node value into the stack
// step 4: initialize an empty array to store the remaining values
// step 5: loop through the stack and skip the element at stack.length - n
// step 6: if the final result is empty, return null
// step 7: create a new linked list using the first value in finalResult
// step 8: initialize reference to the first node
// step 9: loop through the remaining values and create new nodes
// step 10: connect each new node to the previous node and move reference forward
// step 11: return newNode, which points to the beginning of the reconstructed linked list

const removeNthFromEnd = (head, n) => {
  const stack = [];
  let current = head;
  let finalResult = [];

  while (current !== null) {
    stack.push(current.val);
    current = current.next;
  }

  for (let i = 0; i < stack.length; i++) {
    if (i !== stack.length - n) {
      finalResult.push(stack[i]);
    }
  }

  if (finalResult.length < 1) {
    return null;
  }

  let newNode = {
    val: finalResult[0],
    next: null,
  };
  let reference = newNode;

  for (let i = 1; i < finalResult.length; i++) {
    reference.next = {
      val: finalResult[i],
      next: null,
    };

    reference = reference.next;
  }
  return newNode;
};
