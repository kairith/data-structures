import { DoublyNode } from "../../core/doublynode";
import { INavigable } from "../../core/interface";
import { PageVisit } from "./PageVisit";

export class BrowserHistory implements INavigable<PageVisit> {
  private current: DoublyNode<PageVisit> | null = null;

  visit(url: string): PageVisit {
    const newVisit = new PageVisit(url);
    const newNode = new DoublyNode(newVisit);

    if (this.current) {
      this.current.next = null; // Clear forward history
      newNode.prev = this.current;
      this.current.next = newNode;
    }

    this.current = newNode;
    return newVisit;
  }

  getCurrent(): PageVisit | null {
    return this.current ? this.current.value : null;
  }

  goPrev(): PageVisit | null {
    if (this.current?.prev) {
      this.current = this.current.prev;
    }
    return this.getCurrent();
  }

  
goNext(): PageVisit | null {
  if (this.current?.next) {
    this.current = this.current.next;
  }
  return this.getCurrent();
}

get ToGoPrev(): boolean {
  return this.current !== null && this.current.prev !== null;
}

get ToGoNext(): boolean {
  return this.current !== null && this.current.next !== null;
}


}