// PLAN ( APPROACH ONE )
// step 1: initialize head to null and size to 0
// step 2: for get, validate the index and traverse the linked list until the target index is reached
// step 3: for addAtHead, create a new node and point its next to the current head, then update head
// step 4: for addAtTail, create a new node and traverse to the last node, then connect the new node
// step 5: for addAtIndex, validate the index and handle index 0 separately
// step 6: traverse to the node before the target index
// step 7: connect the new node between the current node and the next node
// step 8: for deleteAtIndex, validate the index and handle index 0 separately
// step 9: traverse to the node before the index and skip the node being deleted
// step 10: update size after every successful insertion or deletion

class MyLinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  get(index) {
    if (index < 0 || index >= this.size) {
      return -1;
    }

    let current = this.head;
    let indexCount = 0;

    while (current !== null) {
      if (indexCount === index) {
        return current.val;
      }

      current = current.next;
      indexCount++;
    }

    return -1;
  }

  addAtHead(value) {
    const newNode = {
      val: value,
      next: this.head,
    };

    this.head = newNode;
    this.size++;
  }

  addAtTail(value) {
    const newNode = {
      val: value,
      next: null,
    };

    if (this.head === null) {
      this.head = newNode;
      this.size++;
      return;
    }

    let current = this.head;

    while (current.next !== null) {
      current = current.next;
    }

    current.next = newNode;
    this.size++;
  }

  addAtIndex(index, value) {
    if (index < 0 || index > this.size) {
      return;
    }

    if (index === 0) {
      this.addAtHead(value);
      return;
    }

    const newNode = {
      val: value,
      next: null,
    };

    let current = this.head;
    let indexCount = 0;

    while (indexCount < index - 1) {
      current = current.next;
      indexCount++;
    }

    newNode.next = current.next;
    current.next = newNode;

    this.size++;
  }

  deleteAtIndex(index) {
    if (index < 0 || index >= this.size) {
      return;
    }

    if (index === 0) {
      this.head = this.head.next;
      this.size--;
      return;
    }

    let current = this.head;
    let indexCount = 0;

    while (indexCount < index - 1) {
      current = current.next;
      indexCount++;
    }

    current.next = current.next.next;

    this.size--;
  }
}
