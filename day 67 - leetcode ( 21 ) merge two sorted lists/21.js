// PLAN ( APPROACH ONE ) => array + sorting + linked list reconstruction
// time complexity: O((n + m) log(n + m))
// space complexity: O(n + m)

// step 1: initialize an empty array to store values from both linked lists
// step 2: initialize current1 and current2 to point to the heads of list1 and list2
// step 3: traverse list1 and push every node value into the array
// step 4: traverse list2 and push every node value into the array
// step 5: if the array is empty, return null because both lists are empty
// step 6: sort the array in ascending numerical order
// step 7: create a new linked list using the first value in the sorted array as the head
// step 8: initialize result to point to the new head
// step 9: loop through the remaining array values and create a new node for each value
// step 10: connect each new node to the previous node using result.next
// step 11: move result forward to the newly created node
// step 12: return the new linked list

const mergeTwoLists = (list1, list2) => {
  let values = [];
  let current1 = list1;
  let current2 = list2;

  while (current1 !== null) {
    values.push(current1.val);
    current1 = current1.next;
  }

  while (current2 !== null) {
    values.push(current2.val);
    current2 = current2.next;
  }

  if (values.length === 0) return null;

  values = values.sort((a, b) => a - b);

  const newList = {
    val: values[0],
    next: null,
  };

  let result = newList;

  for (let i = 1; i < values.length; i++) {
    result.next = { val: values[i], next: null };

    result = result.next;
  }

  return newList;
};

// PLAN ( APPROACH TWO ) => two pointers + dummy node + linked list reconstruction
// time complexity: O(n + m)
// space complexity: O(n + m)

// step 1: initialize two pointers to the heads of list1 and list2
// step 2: create a dummy node and initialize values to point to it
// step 3: loop while at least one pointer is not null
// step 4: if firstPointer is null, take the value from secondPointer and move it forward
// step 5: if secondPointer is null, take the value from firstPointer and move it forward
// step 6: if both pointers have nodes, compare their values and select the smaller value
// step 7: create a new node using the selected value and attach it to values.next
// step 8: move values forward to the newly created node
// step 9: repeat until both pointers are null
// step 10: return newNode.next to exclude the dummy node

const mergeTwoLists = (list1, list2) => {
  let firstPointer = list1;
  let secondPointer = list2;

  let newNode = { val: null, next: null };
  let values = newNode;

  while (firstPointer !== null || secondPointer !== null) {
    if (firstPointer === null) {
      values.next = { val: secondPointer.val, next: null };
      secondPointer = secondPointer.next;
    } else if (secondPointer === null) {
      values.next = { val: firstPointer.val, next: null };
      firstPointer = firstPointer.next;
    } else if (firstPointer.val <= secondPointer.val) {
      values.next = { val: firstPointer.val, next: null };
      firstPointer = firstPointer.next;
    } else {
      values.next = { val: secondPointer.val, next: null };
      secondPointer = secondPointer.next;
    }

    values = values.next;
  }

  return newNode.next;
};

// PLAN ( APPROACH THREE ) => two pointers + in-place linked list merging
// time complexity: O(n + m)
// space complexity: O(1)

// step 1: if list1 is null, return list2
// step 2: if list2 is null, return list1
// step 3: compare the first values of both lists and select the smaller node as head
// step 4: move the pointer of the selected list forward
// step 5: initialize current to point to head
// step 6: while both list pointers are not null, compare their current values
// step 7: attach the node with the smaller value to current.next
// step 8: move the pointer of the selected list forward
// step 9: move current forward to the node just attached
// step 10: when one list becomes null, connect current.next to the remaining list
// step 11: return head

const mergeTwoLists = (list1, list2) => {
  if (list1 === null) return list2;
  if (list2 === null) return list1;

  let head;
  let current;

  if (list1.val <= list2.val) {
    head = list1;
    list1 = list1.next;
  } else {
    head = list2;
    list2 = list2.next;
  }

  current = head;

  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }

    current = current.next;
  }

  current.next = list1 !== null ? list1 : list2;

  return head;
};
