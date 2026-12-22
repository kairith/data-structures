

//Exercise 1 : Browser History Manager (Doubly Linked List)
export class PageVisit {
    public readonly VisitAt: Date;

    constructor(public readonly Url: string) {
        if(!Url.trim()) throw new Error("Url cannot be empty");
        this.VisitAt = new Date();
    }
    
}