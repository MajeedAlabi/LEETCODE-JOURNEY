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
