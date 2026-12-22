class feedSystemNode {

    prev: feedSystemNode | null = null;
    next: feedSystemNode | null = null;

    constructor(public activity: string) {
    }
}

class activityfeed {
    private head = new feedSystemNode(""); // dummy: head.next = most recent
    private tail = new feedSystemNode(""); // dummy: tail.prev = oldest
    private count = 0;

    constructor() {
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    addActivity(activity: string): void {
        const node = new feedSystemNode(activity);
        node.prev = this.head;
        node.next = this.head.next;
        this.head.next!.prev = node;
        this.head.next = node;
        this.count++;
    }

    deleteActivity(index: number): void {
        if (index < 0 || index >= this.count) return; // invalid index: do nothing

        let current = this.head.next!;
        for (let i = 0; i < index; i++) {
            current = current.next!;              // walk to the target node
        }
        current.prev!.next = current.next;      // unlink it
        current.next!.prev = current.prev;
        this.count--;
    }


    showActivities(): string[] {
        const result: string[] = [];
        let current = this.head.next!;
        while (current !== this.tail) {
            result.push(current.activity);
            current = current.next!;
        }
        return result;
    }

}

export default activityfeed;