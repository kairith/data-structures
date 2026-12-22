import { DoublyLinkedList } from "../../core/doubleLinkedLink";
import { DoublyNode } from "../../core/doublynode";
import { Activity } from "./activity";

export class ActivityFeed extends DoublyLinkedList<Activity> {
  addActivity(activity: Activity): void {
    this.insertFront(new DoublyNode(activity));
  }

  deleteById(id: number): boolean {
    const node = this.findNode((item) => item.id === id);
    if (!node) return false;
    this.removeNode(node);
    return true;
  }

  showActivities(): readonly Activity[] {
    return this.toArray();
  }
}