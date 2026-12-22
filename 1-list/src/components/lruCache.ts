// exercise 3 : LRU Cache for API Responses (LRU Cache with Doubly Linked List + HashMap) Logic

class LRUNode {
  prev: LRUNode | null = null; // the previoes the head (most recent )
  next: LRUNode | null = null; // the next the tail (least recent)
  constructor(public key: string, public value: string) {}
}

interface Entry {
    key: string;
    node: LRUNode;
}

// hashMap store key value for LRU cache with doubly linked list
class hashMap{

    private bucketCount = 16; // number of buckets for the hash map
    private buckets : Entry[][] = [];


    constructor() {
        for(let i = 0; i<this.bucketCount; i++)
            this.buckets.push([]);
        
           
    }
    private hash(key: string): number { 
         let hash = 0;
         for(let i = 0 ; i<key.length; i++){
            hash = (hash << 5) - hash + key.charCodeAt(i);
            hash |= 0; // Convert 32
         }
         return Math.abs(hash) % this.bucketCount;
    }
    // No built-in Map, Set,
    set(key: string, node: LRUNode): void {
     const bucket = this.buckets[this.hash(key)];
     for (const entry of bucket) {
       if (entry.key === key) {// the key already exists: replace its node
         entry.node = node;
         return;
       }
     }
     bucket.push({ key, node });
   }

   get(key: string): LRUNode | null {
     const bucket = this.buckets[this.hash(key)];
     for (const entry of bucket) {
       if (entry.key === key) return entry.node; // compare real key
     }
     return null;
   }

   delete(key: string): void {
     const bucket = this.buckets[this.hash(key)];
     for (let i = 0; i < bucket.length; i++) {
       if (bucket[i].key === key) {
         bucket.splice(i, 1);
         return;
       }
     }
   }
}

class LRUCache {

    private map = new hashMap();
    private head: LRUNode = new LRUNode("", ""); // dummy head
    private tail: LRUNode = new LRUNode("", ""); // dummy tail

    private countNumber = 0;


    constructor(private capacity: number) {
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    private removeNode(node: LRUNode): void{
        node.prev!.next = node.next;
        node.next!.prev = node.prev;

        
    }

    private addNodeToHead(node : LRUNode): void{
        node.prev = this.head;
        node.next = this.head.next;
        this.head.next!.prev = node;
        this.head.next = node;
    }

    private moveToHead(node: LRUNode): void{
        this.removeNode(node);
        this.addNodeToHead(node);
    }



    get(key:string): string | null {    // O(1) lookup
        const node = this.map.get(key);
        if(!node) return null;
        this.moveToHead(node);
        return node.value;
    }

    put(key: string, value: string): void {
        const existNode = this.map.get(key);// check if the key already in cache
        if(existNode){
            existNode.value = value;
            this.moveToHead(existNode);
            return;
        } 
        if(this.countNumber === this.capacity){
            const tailNode = this.tail.prev!;
            this.removeNode(tailNode);
            this.map.delete(tailNode.key);
            this.countNumber--;  // decrease count when remove tail node
        }

        const newNode = new LRUNode(key, value);
        this.addNodeToHead(newNode);
        this.map.set(key, newNode);
        this.countNumber++; // increase count when add new node

    }
    // Current number of items. It's tracked, so it's O(1).
        size(): number {
            return this.countNumber;
        }

}

export default LRUCache;