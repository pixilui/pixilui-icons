/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-shooting-star{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shooting-star *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shooting-star .s{animation:pxi-shooting-star-s .95s}@keyframes pxi-shooting-star-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(1.6px,-1.6px) rotate(-10deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(-6px,6px) rotate(40deg);opacity:0}37%{transform:translate(8px,-8px) rotate(-80deg) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}68%{transform:translate(-1px,1px) rotate(6deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shooting-star .a{animation:pxi-shooting-star-a .95s}@keyframes pxi-shooting-star-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(1px,-1px) scale(1.1);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(-5px,5px) scale(.3);opacity:0}35%,42%{transform:translate(4px,-4px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}72%{transform:translate(-.8px,.8px) scale(1.12)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shooting-star .b{animation:pxi-shooting-star-b .95s}@keyframes pxi-shooting-star-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(1px,-1px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(-4px,4px) scale(.3);opacity:0}31%,50%{transform:translate(3px,-3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{opacity:1}78%{transform:translate(-.6px,.6px)}92%{transform:none}}}.pxi-shooting-star .s{transform-box:view-box;transform-origin:8.75px 15.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShootingStar = forwardRef(function IconShootingStar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-shooting-star", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-shooting-star ${className}` : "pxi pxi-shooting-star",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.2 10.64A0.6 0.6 0 0 1 9.3 10.64L10.28 12.93A0.25 0.25 0 0 0 10.49 13.08L12.96 13.3A0.6 0.6 0 0 1 13.3 14.35L11.43 15.99A0.25 0.25 0 0 0 11.35 16.23L11.9 18.65A0.6 0.6 0 0 1 11.01 19.3L8.88 18.03A0.25 0.25 0 0 0 8.62 18.03L6.49 19.3A0.6 0.6 0 0 1 5.6 18.65L6.15 16.23A0.25 0.25 0 0 0 6.07 15.99L4.2 14.35A0.6 0.6 0 0 1 4.54 13.3L7.01 13.08A0.25 0.25 0 0 0 7.22 12.93Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M13.75 9.75L20.5 3" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M10.5 6.5L14 3" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17.5 13.5L21 10" })
        ]
      }
    )
  ] });
});
export {
  IconShootingStar
};
