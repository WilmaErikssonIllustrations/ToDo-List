export class Task {
    text;
    done;
    closed;

    constructor(text, done, closed) {
        this.text = text;
        this.done = done;
        this.closed = closed;
    }
}