gsap.registerPlugin(SplitText);
const split = new SplitText(".hero__title", {
  type: "lines,words,chars",
});

const tl = gsap.timeline();
 tl.fromTo(
    ".hero__q",
    {scale:2,
      y: 350,
      opacity: 0,
    },
    {scale:1,
      y: 0,
      opacity: 1,
      duration: 2.2,
      ease: "back.out(1)"

    })
  .from(".hero__landscape",
    {
      y: 150,
      ease: "power2.out",
      opacity: 0,
      duration:2,
    },"-=1.4",
  ).addLabel("text")
  .from(split.words, {
    opacity:0,
    y:100,
    duration:1,
    stagger:0.05,
    ease: "back.out(1)",
 },"text-=1.8")
 .from(".btn--dark",
    {
      clipPath: "inset(0 0 0 100%)",
      opacity:1,
      duration: 1.5,
      ease: "power2.out"
    },"text-=1.2"
 )
 .from(".btn--light",
    {
      clipPath: "inset(0 100% 0 0)",
      opacity:1,
      duration:1.5,
      ease: "power2.out"
    },"<"
 )
 .from(
    ".stat--clients",
    {
      y: 100,
      x:-100,
      ease: "back.out(2)",
      opacity: 0,
      duration: 1.5,
    },
    "-=1.2",
  )
  .from(
    ".stat--reviews",
    {
      y: 100,
      x:100,
      ease: "back.out(2)",
      opacity: 0,
      duration: 1.5,
    },
    "-=1.2",
  )
  .from(".header",
    {
      y:-100,
      duration:1,
      ease: "back.out(2)"
    },"<"
  )






















//   .addLabel("btnreveal")
//   .fromTo(
//     ".btn",
//     {
//       clipPath: "inset(100% 0 0 0)",
//     },
//     {
//       clipPath: "inset(0% 0 0 0)",
//       opacity: 1,
//       duration: 1,
//       duration: 1,
//       ease: "power2.out",
//     },
//     "btnreveal-=1.2",
//   )

//   .from(
//     ".stat",
//     {
//       y: 100,
//       ease: "power2.out",
//       opacity: 0,
//       duration: 1.8,
//     },
//     "btnreveal-=1.2",
//   );
