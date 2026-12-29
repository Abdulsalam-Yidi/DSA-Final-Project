
class Stack {
    constructor() {
        this.items = [];
    }

    push(operation) {
        this.items.push(operation);
    }

    pop() {
        if (this.isEmpty()) {
            return null;
        }

        return this.items.pop();
    }

    peek() {
        return this.items[this.items.length - 1] || null;
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }
}

module.exports = Stack;
