// Exercise 2 OOP concepts: Product Carousel (Doubly Linked List)
import { useEffect, useRef, useState } from "react";
import classic from "../assets/classicshoe.jpg";
import highlight from "../assets/highlighshoe.jpg";
import onesmall from "../assets/onesmallshoe.jpg";
import white from "../assets/whiteshoe.jpg";
import young from "../assets/youngshoe.jpg";
import { CircularCarousel } from "../exercises/carousel/CircleCarousel";
import { ProductSlide } from "../exercises/carousel/ProductSlide";
import { ScrollPhysics } from "../exercises/carousel/ScrollPhysics";

const CARD_W = 320;
const GAP = 28;

function createShoeCarousel(): CircularCarousel<ProductSlide> {
  const carousel = new CircularCarousel<ProductSlide>();
  carousel.add(new ProductSlide("Classic Shoes", classic));
  carousel.add(new ProductSlide("Highlight Sneakers", highlight));
  carousel.add(new ProductSlide("Mini Runners", onesmall));
  carousel.add(new ProductSlide("White Court", white));
  carousel.add(new ProductSlide("Young Street", young));
  return carousel;
}

const InfiniteImageScrollingPage = () => {
  const [carousel] = useState(createShoeCarousel);
  const [activeSlide, setActiveSlide] = useState<ProductSlide | null>(() => carousel.getCurrent());

  const slides = carousel.toArray();
  const setWidth = (CARD_W + GAP) * slides.length;

  const trackRef = useRef<HTMLDivElement>(null);
  const physicsRef = useRef<ScrollPhysics>(new ScrollPhysics(setWidth));

  useEffect(() => {
    let raf = 0;
    const render = () => {
      const x = physicsRef.current.tick();
      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(${x}px)`;
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handlePrev = () => {
    setActiveSlide(carousel.goPrev());
    physicsRef.current.slideBy(CARD_W + GAP);
  };

  const handleNext = () => {
    setActiveSlide(carousel.goNext());
    physicsRef.current.slideBy(-(CARD_W + GAP));
  };

  const items = [...slides, ...slides, ...slides];



  return (
   <div style={{ padding: "40px 0", fontFamily: "Inter, system-ui, sans-serif" }}>
     <div style={{ padding: "0 40px 24px", display: "flex", alignItems: "center", gap: 12 }}>
       <button onClick={handlePrev} disabled={!carousel.ToGoPrev}>Prev</button>
       <strong>Current: {activeSlide?.Name ?? "Empty"}</strong>
       <button onClick={handleNext} disabled={!carousel.ToGoNext}>Next</button>
     </div>

     <div
       onPointerDown={(e) => {
         physicsRef.current.startDrag(e.clientX);
         e.currentTarget.setPointerCapture(e.pointerId);
       }}
       onPointerMove={(e) => physicsRef.current.moveDrag(e.clientX)}
       onPointerUp={() => physicsRef.current.endDrag()}
       onPointerCancel={() => physicsRef.current.endDrag()}
       style={{ overflow: "hidden", cursor: "grab", touchAction: "pan-y", userSelect: "none" }}
     >
       <div ref={trackRef} style={{ display: "flex", gap: GAP, width: "max-content", willChange: "transform" }}>
         {items.map((slide, i) => (
           <div
             key={`${slide.Name}-${i}`}
             style={{
               width: CARD_W,
               flex: "none",
               boxSizing: "border-box",
               background: "#18181b",
               border: activeSlide?.Name === slide.Name ? "2px solid #3b82f6" : "1px solid #27272a",
               borderRadius: 20,
               padding: 18,
               color: "#fff",
             }}
           >
             <img
               src={slide.ImageUrl}
               alt={slide.Name}
               draggable={false}
               style={{ width: "100%", height: 220, objectFit: "cover", borderRadius: 10, display: "block", pointerEvents: "none" }}
             />
             <h3 style={{ margin: "22px 0 0", fontWeight: 500, fontSize: 20 }}>{slide.Name}</h3>
           </div>
         ))}
       </div>
     </div>
   </div>
 );

}

export default InfiniteImageScrollingPage;