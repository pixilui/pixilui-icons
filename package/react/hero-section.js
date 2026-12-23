/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hero-section{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hero-section *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hero-section .a{animation:pxi-hero-section-a 1.1s}@keyframes pxi-hero-section-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-1px) scale(.6,1);opacity:0}20%{transform:translateY(4px) scale(.6,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{opacity:1}46%{transform:translateY(-.6px) scale(1.05,1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hero-section .b{animation:pxi-hero-section-b 1.1s}@keyframes pxi-hero-section-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-1px) scale(.6,1);opacity:0}30%{transform:translateY(4px) scale(.6,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}56%{transform:translateY(-.6px) scale(1.06,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hero-section .c{animation:pxi-hero-section-c 1.1s}@keyframes pxi-hero-section-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.4px) scale(.9)}36%{transform:translateY(1.4px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.9px) scale(1.05)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hero-section .r{animation:pxi-hero-section-r 1.1s}@keyframes pxi-hero-section-r{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateX(1.4px)}94%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHeroSection = forwardRef(function IconHeroSection2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hero-section", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsxs(
      "svg",
      {
        ref,
        viewBox: "0 0 24 24",
        width: size,
        height: size,
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": named ? void 0 : true,
        role: named ? "img" : void 0,
        ...props,
        "data-pxi-still": still ? "" : void 0,
        className: className ? `pxi pxi-hero-section ${className}` : "pxi pxi-hero-section",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4 4H20" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.5 9H16.5" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M5 17.35A3.85 3.85 0 0 1 8.85 13.5L15.15 13.5A3.85 3.85 0 0 1 19 17.35L19 17.4A3.85 3.85 0 0 1 15.15 21.25L8.85 21.25A3.85 3.85 0 0 1 5 17.4Z" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M9.75 17.38L14 17.38M12.65 15.78L13.97 17.1A0.4 0.4 0 0 1 13.97 17.66L12.65 18.98" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconHeroSection
};
