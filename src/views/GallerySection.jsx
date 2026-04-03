import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

import '../gsap-brand.css'
gsap.registerPlugin(ScrollTrigger,Flip);
const GallerySection = () => {
  const galleryRef = useRef(null);
  let flipCtx = useRef(null);

  const createTween = () => {
    if (!galleryRef.current) return;

    const galleryElement = galleryRef.current;
    const galleryItems = galleryElement.querySelectorAll(".gallery__item");

    flipCtx.current && flipCtx.current.revert();
    galleryElement.classList.remove("gallery--final");

    flipCtx.current = gsap.context(() => {
      galleryElement.classList.add("gallery--final");
      const flipState = Flip.getState(galleryItems);
      galleryElement.classList.remove("gallery--final");

      const flip = Flip.to(flipState, {
        simple: true,
        ease: "expoScale(1, 5)",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: galleryElement,
          start: "center center",
          end: "+=100%",
          scrub: true,
          pin: galleryElement.parentNode,
          // markers: true
        },
      });
      tl.add(flip);

      return () => gsap.set(galleryItems, { clearProps: "all" });
    });
  };

  useEffect(() => {
    createTween();
    window.addEventListener("resize", createTween);

    return () => {
      window.removeEventListener("resize", createTween);
      flipCtx.current && flipCtx.current.revert();
    };
  }, []);

  return (
    <>
      <div className="gallery-wrap">
        <div
          className="gallery gallery--bento gallery--switch"
          id="gallery-8"
          ref={galleryRef}
        >
          <div className="gallery__item">
            <img
              src="https://assets.codepen.io/16327/portrait-pattern-1.jpg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="https://assets.codepen.io/16327/portrait-image-12.jpg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="https://assets.codepen.io/16327/portrait-image-8.jpg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="https://assets.codepen.io/16327/portrait-pattern-2.jpg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="https://assets.codepen.io/16327/portrait-image-4.jpg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="https://assets.codepen.io/16327/portrait-image-3.jpg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="https://assets.codepen.io/16327/portrait-pattern-3.jpg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="https://assets.codepen.io/16327/portrait-image-1.jpg"
              alt=""
            />
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Here is some content</h2>
        {[...Array(8)].map((_, i) => (
          <p key={i}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
        ))}
      </div>
    </>
  );
};

export default GallerySection;