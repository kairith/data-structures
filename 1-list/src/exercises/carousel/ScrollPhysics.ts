
// Exercise 2 OOP concepts: Product Carousel (Doubly Linked List)
export class ScrollPhysics {
    private x: number;
    private velocity: number = 0;
    private dragging: boolean = false;
    private lastX: number = 0;


    constructor(
  private readonly setWidth: number,
  private readonly friction = 0.95
   ) {
  this.x = -setWidth;
   }

   startDrag(clientX: number): void {
  this.dragging = true;
  this.lastX = clientX;
  this.velocity = 0;
}

moveDrag(clientX: number): void {
  if (!this.dragging) return;
  const dx = clientX - this.lastX;
  this.lastX = clientX;
  this.x += dx;
  this.velocity = dx;
}

endDrag(): void {
  this.dragging = false;
}

nudge(deltaX: number): void {
  this.velocity += deltaX;
}

tick(): number {
  if (!this.dragging) {
    this.x += this.velocity;
    this.velocity *= this.friction;
    if (Math.abs(this.velocity) < 0.05) this.velocity = 0;
  }
  // Wrap seamlessly within [-setWidth, 0)
  this.x = ((((this.x + this.setWidth) % this.setWidth) + this.setWidth) % this.setWidth) - this.setWidth;
  return this.x;
}

}