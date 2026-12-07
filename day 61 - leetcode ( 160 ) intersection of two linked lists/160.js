// PLAN ( APPROACH ONE ) => hash set + linked list traversal
// time complexity: O(n + m)
// space complexity: O(n)

// step 1: initialize an empty set to store visited nodes
// step 2: initialize currentB to headB
// step 3: traverse linked list B and add every node to the set
// step 4: initialize currentA to headA
// step 5: traverse linked list A and check if the current node exists in the set
// step 6: if the node exists, return currentA because it is the intersection node
// step 7: otherwise, move currentA to the next node
// step 8: if we reach null, return null because there is no intersection

const getIntersectionNode = function (headA, headB) {
  const visitedNodes = new Set();

  let currentB = headB;
  let currentA = headA;

  while (currentB !== null) {
    visitedNodes.add(currentB);
    currentB = currentB.next;
  }

  while (currentA !== null) {
    if (visitedNodes.has(currentA)) {
      return currentA;
    }

    currentA = currentA.next;
  }

  return null;
};

// PLAN ( APPROACH TWO ) => two pointers + linked list traversal
// time complexity: O(n + m)
// space complexity: O(1)

// step 1: initialize pointerA to headA and pointerB to headB
// step 2: loop while both pointers are not pointing to the same node
// step 3: move pointerA to the next node, or redirect it to headB if it reaches null
// step 4: move pointerB to the next node, or redirect it to headA if it reaches null
// step 5: continue until both pointers meet at the intersection node or both reach null
// step 6: return pointerA

const getIntersectionNode = function (headA, headB) {
  let pointerA = headA;
  let pointerB = headB;

  while (pointerA !== pointerB) {
    pointerA = pointerA === null ? headB : pointerA.next;
    pointerB = pointerB === null ? headA : pointerB.next;
  }

  return pointerA;
};
