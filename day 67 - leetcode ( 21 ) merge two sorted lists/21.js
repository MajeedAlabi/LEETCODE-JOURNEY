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
