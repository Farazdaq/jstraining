/**
 * Queue
 * -----
 * Follows FIFO: First In, First Out.
 * enqueue() to add, dequeue() to remove.
 * Used in: task scheduling, BFS traversal.
 */

class Queue {
  constructor() {
    this.items = [];
  }
  enqueue(element) {
    this.items.push(element);
  }
  dequeue() {
    return this.items.shift();
  }
}

let q = new Queue();
q.enqueue(1);
q.enqueue(2);
console.log(q.dequeue()); // 1
