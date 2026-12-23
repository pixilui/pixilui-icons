/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-reveal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-reveal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){.pxi-reveal .x,.pxi-reveal .y{transition:opacity .18s,scale .32s cubic-bezier(.34,1.56,.64,1),rotate .32s cubic-bezier(.34,1.56,.64,1)}.pxi-reveal .y,[data-state=revealed] .pxi-reveal .x{scale:.3;rotate:-60deg}[data-state=revealed] .pxi-reveal .y{scale:1;rotate:0deg}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reveal .e{animation:pxi-reveal-look .9s ease-in-out}@keyframes pxi-reveal-look{18%{transform:translateX(-3px)}42%{transform:translateX(3px)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reveal .x{animation:pxi-reveal-blink .9s}@keyframes pxi-reveal-blink{0%,62%,to{transform:none}72%{transform:scaleY(.08)}}[data-state=revealed] .pxi-reveal .z{animation:pxi-draw .3s cubic-bezier(.55,0,1,.45) .12s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-reveal .y,[data-state=revealed] .pxi-reveal .x{opacity:0}[data-state=revealed] .pxi-reveal .y{opacity:1}.pxi-reveal .z{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconReveal = forwardRef(function IconReveal2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-reveal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-reveal ${className}` : "pxi pxi-reveal",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "x", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.3 13C1.9 12.4 1.9 11.6 2.3 11C4.5 7.6 8 5.5 12 5.5C16 5.5 19.5 7.6 21.7 11C22.1 11.6 22.1 12.4 21.7 13C19.5 16.4 16 18.5 12 18.5C8 18.5 4.5 16.4 2.3 13Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M9 12a3 3 0 1 1 6 0a3 3 0 1 1 -6 0Z" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "y", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.2 5.85A10.6 10.6 0 0 1 12 5.5C16 5.5 19.5 7.6 21.7 11C22.1 11.6 22.1 12.4 21.7 13A12 12 0 0 1 19.2 15.75M6.4 7.2A12 12 0 0 0 2.3 11C1.9 11.6 1.9 12.4 2.3 13C4.5 16.4 8 18.5 12 18.5C13.9 18.5 15.7 18 17.3 17.2M9.9 9.9A3 3 0 0 0 14.1 14.1" }),
            /* @__PURE__ */ jsx("path", { className: "z", pathLength: "1", d: "M3.5 3.5L20.5 20.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconReveal
};
