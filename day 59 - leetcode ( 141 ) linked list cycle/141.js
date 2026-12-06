// PLAN ( APPROACH ONE ) => hash set + linked list traversal
// time complexity: O(n)
// space complexity: O(n)

// step 1: initialize an empty set to keep track of visited nodes
// step 2: initialize current to head to start traversing the linked list
// step 3: loop through the linked list while current is not null
// step 4: check if the current node already exists in the set
// step 5: if it exists, return true because we have encountered a cycle
// step 6: otherwise, add the current node to the set
// step 7: move current to the next node
// step 8: if we reach null, return false because there is no cycle

const hasCycle = (head) => {
  const reference = new Set();
  let current = head;

  while (current !== null) {
    if (reference.has(current)) {
      return true;
    }

    reference.add(current);
    current = current.next;
  }

  return false;
};

// PLAN ( APPROACH TWO ) => floyd's cycle detection algorithm two pointer => ( slow and fast pointers )
// time complexity: O(n)
// space complexity: O(1)

// step 1: initialize slow and fast pointers to head
// step 2: loop while fast and fast.next are not null
// step 3: move slow one node forward
// step 4: move fast two nodes forward
// step 5: check if slow and fast point to the same node
// step 6: if they meet, return true because a cycle exists
// step 7: if fast reaches null, return false because there is no cycle

const hasCycle = (head) => {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }

  return false;
};
