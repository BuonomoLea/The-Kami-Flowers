
gsap.to(".title", {
  duration: 1.2, text: "The Kami FLowers", ease: "none"});


let split = SplitText.create(".paraph", { type: "words" });

gsap.from(split.words, {
  duration: 1.4, 
  autoAlpha: 0,
  stagger: 0.06
});
