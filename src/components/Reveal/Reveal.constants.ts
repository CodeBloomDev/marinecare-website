// What rises into view on scroll. The ports map, the legal text and the footer
// are left out on purpose: they are always fully drawn.
export const targets = [
  ".sectionHead",
  ".cards > *",
  ".serviceGrid > *",
  ".tmnBand .wrap > *",
  ".tmnAbout > *",
  ".company",
  ".homeCta",
  ".band .wrap > *",
  ".inside > h2",
  ".inside > p",
  ".equipment > *",
  ".assignments > *",
  ".formGrid > *",
  ".person h3",
  ".person ul",
  ".person table",
  ".lines > li",
  ".register > div",
  ".serviceCta",
].join(",");

export const motion = {
  keyframes: [
    { opacity: 0, translate: "0 2.5rem" },
    { opacity: 1, translate: "none" },
  ],
  duration: 850,
  easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  // Gap between items that arrive together, such as a row of cards.
  stagger: 90,
  // Items start once they are this far above the bottom of the screen.
  margin: "0px 0px -8% 0px",
};
