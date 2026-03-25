gsap.registerPlugin(ScrollTrigger);

// HERO animation
gsap.from(".hero-text h1", {
  y:80,
  opacity:0,
  duration:1
});

gsap.from(".hero-text p", {
  y:50,
  opacity:0,
  delay:0.3
});

// FEATURES
gsap.from(".feature", {
  scrollTrigger: ".features",
  y:80,
  opacity:0,
  stagger:0.2
});

// BOX animation
gsap.from(".box", {
  scrollTrigger: ".showcase",
  scale:0.8,
  opacity:0,
  stagger:0.3
});