// PLAN ( APPROACH ONE ) => two dummy nodes + linked list traversal
// time complexity: O(n)
// space complexity: O(1)

// step 1: create two dummy nodes, one for the odd list and one for the even list
// step 2: initialize oddHead and evenHead to point to their respective dummy nodes
// step 3: initialize current to head and count to 1
// step 4: while current is not null, save current.next in a temporary variable
// step 5: disconnect the current node from its original next node using current.next = null
// step 6: if count is odd, attach current to the odd list and move oddHead forward
// step 7: if count is even, attach current to the even list and move evenHead forward
// step 8: move current to the saved next node
// step 9: increment count
// step 10: connect the last odd node to the first actual even node
// step 11: return oddList.next to get the reordered list

const oddEvenList = (head) => {
  const oddList = {
    val: null,
    next: null,
  };

  const evenList = {
    val: null,
    next: null,
  };

  let oddHead = oddList;
  let evenHead = evenList;

  let count = 1;
  let current = head;

  while (current !== null) {
    // save the original next node
    let next = current.next;

    // disconnect the current node from its old connection
    current.next = null;

    if (count % 2 === 1) {
      oddHead.next = current;
      oddHead = oddHead.next;
    } else {
      evenHead.next = current;
      evenHead = evenHead.next;
    }

    // move to the next original node
    current = next;
    count++;
  }

  // connect the odd list to the even list
  oddHead.next = evenList.next;

  // return the first actual odd node
  return oddList.next;
};
