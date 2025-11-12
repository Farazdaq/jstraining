/**
 * Deque
 * -----
 * Double-ended queue.
 * Supports both stack and queue operations.
 * Used in: sliding window algorithms, palindrome checking.
 */

class Deque {
  constructor() {
    this.items = [];
  }
  addFront(element) {
    this.items.unshift(element);
  }
  addRear(element) {
    this.items.push(element);
  }
  removeFront() {
    return this.items.shift();
  }
  removeRear() {
    return this.items.pop();
  }
}

let d = new Deque();
d.addRear(10);
d.addFront(5);
console.log(d.removeRear()); // 10
