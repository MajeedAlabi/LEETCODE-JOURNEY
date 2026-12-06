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
