// PLAN ( APPROACH ONE ) => two pointers + linked list traversal
// time complexity: O(n)
// space complexity: O(1)

// step 1: keep removing the head while its value matches val
// step 2: initialize current to head and prev to null
// step 3: traverse the linked list while current is not null
// step 4: if current.val matches val, skip the current node using prev.next = current.next
// step 5: otherwise, move prev to current
// step 6: move current to current.next
// step 7: repeat until the entire linked list has been traversed
// step 8: return head

const removeElements = (head, val) => {
  while (head !== null && head.val === val) {
    head = head.next;
  }

  let current = head;
  let prev = null;

  while (current !== null) {
    if (current.val === val) {
      prev.next = current.next;
    } else {
      prev = current;
    }

    current = current.next;
  }

  return head;
};
