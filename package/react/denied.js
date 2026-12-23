/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-denied{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-denied *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=denied],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-denied .k{animation:pxi-denied-k .55s cubic-bezier(.34,1.56,.64,1)}@keyframes pxi-denied-k{from{transform:rotate(-120deg) scale(.3)}}:is([data-state=denied],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-denied .z{animation:pxi-draw .25s cubic-bezier(.55,0,1,.45) .3s both}:is([data-state=denied],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-denied .u{animation:pxi-denied-no .5s ease-in-out .35s}@keyframes pxi-denied-no{25%{transform:translateX(-1.2px)}50%{transform:translateX(1.1px)}75%{transform:translateX(-.5px)}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-denied .z{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDenied = forwardRef(function IconDenied2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-denied", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-denied ${className}` : "pxi pxi-denied",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "u", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 20.5C3 16.6 6.4 14 11 14H11.5" }),
            /* @__PURE__ */ jsx("path", { d: "M6.75 6.75a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0Z" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M14 17.75a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "z", pathLength: "1", d: "M15.2 15.2L20.3 20.3" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconDenied
};
