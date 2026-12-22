

export class DoublyNode<T> {
    prev: DoublyNode<T> | null = null;
    next: DoublyNode<T> | null = null;
    constructor(public value: T) {
        
    }
}