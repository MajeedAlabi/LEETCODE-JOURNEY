// PLAN ( APPROACH ONE ) => hash map + linked list traversal
// time complexity: O(n)
// space complexity: O(n)

// step 1: initialize an empty map to store visited nodes and their indexes
// step 2: initialize current to head and index to 0
// step 3: loop through the linked list while current is not null
// step 4: check if the current node already exists in the map
// step 5: if it exists, return current because it is the node where the cycle begins
// step 6: otherwise, store the current node and its index in the map
// step 7: move current to the next node
// step 8: increment index
// step 9: if we reach null, return null because there is no cycle

const detectCycle = (head) => {
  const reference = new Map();
  let current = head;
  let index = 0;

  while (current !== null) {
    if (reference.has(current)) {
      return current;
    }

    reference.set(current, index);
    current = current.next;
    index++;
  }

  return null;
};

// PLAN ( APPROACH TWO ) => floyd's cycle detection algorithm ( slow and fast pointers )
// time complexity: O(n)
// space complexity: O(1)

// step 1: initialize slow, fast, and current pointers to head
// step 2: loop while fast and fast.next are not null
// step 3: move slow one node forward
// step 4: move fast two nodes forward
// step 5: check if slow and fast point to the same node
// step 6: if they meet, break out of the loop because a cycle exists
// step 7: check if fast or fast.next is null, return null if there is no cycle
// step 8: move current and slow one node forward at the same pace until they meet
// step 9: return current because it points to the beginning of the cycle

const detectCycle = (head) => {
  let slow = head;
  let fast = head;
  let current = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      break;
    }
  }

  if (fast === null || fast.next === null) {
    return null;
  }

  while (current !== slow) {
    current = current.next;
    slow = slow.next;
  }

  return current;
};
