/**
 * Stack
 * -----
 * Follows LIFO: Last In, First Out.
 * push() to add, pop() to remove.
 * Used in: recursion, undo/redo, expression parsing.
 */

class Stack {
  constructor() {
    this.items = [];
  }
  push(element) {
    this.items.push(element);
  }
  pop() {
    return this.items.pop();
  }
  peek() {
    return this.items[this.items.length - 1];
  }
}

let stack = new Stack();
stack.push(10);
stack.push(20);
console.log(stack.pop()); // 20
