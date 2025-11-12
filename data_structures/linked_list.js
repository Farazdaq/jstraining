/**
 * Linked List
 * ------------
 * A chain of nodes where each node holds a value and reference to the next node.
 * Access: O(n)
 * Insert/Delete at head: O(1)
 */

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(value) {
    let newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next) current = current.next;
    current.next = newNode;
  }

  print() {
    let current = this.head;
    while (current) {
      console.log(current.value);
      current = current.next;
    }
  }
}

let list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.print(); // 10 → 20 → 30
