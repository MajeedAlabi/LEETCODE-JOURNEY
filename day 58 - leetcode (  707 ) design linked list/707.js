// PLAN ( APPROACH ONE ) => using single linked list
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

// PLAN ( APPROACH TWO ) => using double linked list
// step 1: initialize head and tail to null and size to 0
// step 2: for get, validate the index and traverse the linked list until the target index is reached
// step 3: for addAtHead, create a new node and point its next to the current head
// step 4: update the current head's prev to the new node, then update head
// step 5: if the list is empty, make the new node both head and tail
// step 6: for addAtTail, create a new node and point its prev to the current tail
// step 7: update the current tail's next to the new node, then update tail
// step 8: if the list is empty, make the new node both head and tail
// step 9: for addAtIndex, validate the index and handle index 0 and size separately
// step 10: traverse to the node currently at the target index
// step 11: connect the new node between the previous node and the current node
// step 12: update the next and prev pointers of all affected nodes
// step 13: for deleteAtIndex, validate the index and traverse to the target node
// step 14: connect the previous node directly to the next node
// step 15: if deleting the head or tail, update the respective pointer
// step 16: update size after every successful insertion or deletion

class MyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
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
      prev: null,
    };

    if (this.head === null) {
      this.tail = newNode;
    } else {
      this.head.prev = newNode;
    }

    this.head = newNode;
    this.size++;
  }

  addAtTail(value) {
    const newNode = {
      val: value,
      next: null,
      prev: this.tail,
    };

    if (this.tail === null) {
      this.head = newNode;
    } else {
      this.tail.next = newNode;
    }

    this.tail = newNode;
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

    if (index === this.size) {
      this.addAtTail(value);
      return;
    }

    let current = this.head;
    let indexCount = 0;

    while (indexCount < index) {
      current = current.next;
      indexCount++;
    }

    const newNode = {
      val: value,
      next: current,
      prev: current.prev,
    };

    current.prev.next = newNode;
    current.prev = newNode;

    this.size++;
  }

  deleteAtIndex(index) {
    if (index < 0 || index >= this.size) {
      return;
    }

    let current = this.head;
    let indexCount = 0;

    while (indexCount < index) {
      current = current.next;
      indexCount++;
    }

    if (current.prev !== null) {
      current.prev.next = current.next;
    } else {
      this.head = current.next;
    }

    if (current.next !== null) {
      current.next.prev = current.prev;
    } else {
      this.tail = current.prev;
    }

    this.size--;
  }
}
