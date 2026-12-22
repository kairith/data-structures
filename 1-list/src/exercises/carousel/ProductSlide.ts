// Exercise 2 OOP concepts: Product Carousel (Doubly Linked List)
export class ProductSlide {
  constructor(
    public readonly Name: string,
    public readonly ImageUrl: string
  ) {
    if (!Name.trim()) throw new Error("Slide name cannot be empty");
    if (!ImageUrl.trim()) throw new Error("ImageUrl cannot be empty");
  }
}