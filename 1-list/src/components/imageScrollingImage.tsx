// exercise 2: Infinite Image Carousel (Circular Linked List) logic
class imageNode {

    prev : imageNode = this; // prev of carousel for circular doubly linked list
    next : imageNode = this;
    constructor(public url : string) {

    }
  
}

class CarouselSrolling { // define class for carousel with doubly linked list

    private head: imageNode | null = null;
    private current : imageNode  | null = null;

    addImage(url : string) : void{
       const node = new imageNode(url); // add new image to carousel 
       if(!this.head){
       this.head = this.current = node;
       return;
      }
      const endCircle = this.head.prev; // define the end of the circle of images
      endCircle.next = node; // new node for end of circle
      node.prev = endCircle;
      node.next = this.head; // new image start after pass the lastest image
      this.head.prev = node;
    }
     

    nextImage(): string { 
     if (!this.current) throw new Error("empty carousel"); // move to next image in carousel
     this.current = this.current.next;
     return this.current.url;
   }

   prevImage(): string {
     if (!this.current) throw new Error("empty carousel"); // move to previous image in carousel
     this.current = this.current.prev;
     return this.current.url;
   }

    peekPrev(): string | null { 
        return this.current ? this.current.prev.url : null;
    }

    peekNext(): string | null {
        return this.current ? this.current.next.url : null;
    }

    getCurrentImage() :string  | null  { // get the current image in carousel
        return this.current ? this.current.url : null;
    }

};

export default CarouselSrolling;
