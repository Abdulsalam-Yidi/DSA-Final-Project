
class Queue {
    constructor() {
        this.items = [];
        this.front = 0;
    }

    enqueue(request) {
        this.items.push(request);
    }

    dequeue() {
        if (this.isEmpty()) {
            return null;
        }

        const request = this.items[this.front];
        this.front++;

        if (this.front === this.items.length) {
            this.items = [];
            this.front = 0;
        }

        return request;
    }

    isEmpty() {
        return this.front >= this.items.length;
    }

    display() {
        return this.items.slice(this.front);
    }
}

module.exports = Queue;
