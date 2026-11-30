class MyLinkedList {
  constructor() {
    this.head = {};
  }

  get(index) {
    let indexCount = 0;
    while (this.head !== null) {
      this.head.next;
      indexCount++;

      if (indexCount === index) {
        return this.head.value;
      }
    }

    if (indexCount < index) {
      return -1;
    }else{
        return this.head.value
    }
  }

  addAtHead(value) {
    const newList = { val: value, next: { ...this.head } };
    this.head = newList;
  }

  addAtTail(value) {
    const newList = { ...this.head, val: value, next: null };
  }

  addAtIndex(index, value) {}

  deleteAtIndex(index){}
}

const result = new MyLinkedList();
result.addAtHead(5);
result.addAtHead(6);
result.addAtHead(7);
result.addAtHead(8);
console.log("first", result.get(1));
// console.log("result", result);
