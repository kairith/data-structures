import { useEffect, useRef } from "react";
import classic from "../assets/classicshoe.jpg";
import highlight from "../assets/highlighshoe.jpg";
import onesmall from "../assets/onesmallshoe.jpg";
import white from "../assets/whiteshoe.jpg";
import young from "../assets/youngshoe.jpg";

const PRODUCTS = [ // list of products with images for add to carousel
  { name: "Classic Shoes", img: classic },
  { name: "Highlight Sneakers", img: highlight },
  { name: "Mini Runners", img: onesmall },
  { name: "White Court", img: white },
  { name: "Young Street", img: young },
];

const CARD_W = 320;
const GAP = 28;
const SET_W = (CARD_W + GAP) * PRODUCTS.length;
const FRICTION = 0.95;

const InfiniteImageScrolling = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const state = useRef({ x: -SET_W, vel: 0, dragging: false, lastX: 0 });

  useEffect(() => { // execute the animation frame for the carousel scrolling effect
    let raf = 0;
    const s = state.current;
    const render = () => {
      if (!s.dragging) {
        s.x += s.vel;
        s.vel *= FRICTION;
        if (Math.abs(s.vel) < 0.05) s.vel = 0;
      }
      // wrap seamlessly within [-SET_W, 0) across the 3 copies
      s.x = ((((s.x + SET_W) % SET_W) + SET_W) % SET_W) - SET_W;
      if (trackRef.current) trackRef.current.style.transform = `translateX(${s.x}px)`;
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onDown = (e: React.PointerEvent) => {
    const s = state.current;
    s.dragging = true;
    s.lastX = e.clientX;
    s.vel = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    s.lastX = e.clientX;
    s.x += dx;
    s.vel = dx; // release speed = last movement
  };

  const onUp = () => {
    state.current.dragging = false;
  };

  const items = [...PRODUCTS, ...PRODUCTS, ...PRODUCTS]; // 

  return (
    <div style={{ minHeight: "100vh", padding: "60px 0", fontFamily: "Inter, system-ui, sans-serif" }}>
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        style={{ overflow: "hidden", cursor: "grab", touchAction: "pan-y", userSelect: "none" }}
      >
        <div ref={trackRef} style={{ display: "flex", gap: GAP, width: "max-content", willChange: "transform" }}>
          {items.map((p, i) => (
            <div
              key={i}
              style={{
                width: CARD_W,
                flex: "none",
                boxSizing: "border-box",
                background: "#18181b",
                border: "1px solid #27272a",
                borderRadius: 20,
                padding: 18,
                color: "#fff",
              }}
            >
              <img
                src={p.img}
                alt={p.name}
                draggable={false}
                style={{ width: "100%", height: 220, objectFit: "cover", borderRadius: 10, display: "block", pointerEvents: "none" }}
              />
              <h3 style={{ margin: "22px 0 0", fontWeight: 500, fontSize: 20 }}>{p.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteImageScrolling;
